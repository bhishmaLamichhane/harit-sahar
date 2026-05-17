import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { PickupStatus, UserRole } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { CollectorAssignmentService } from './collector-assignment.service';
import { RewardsService } from '../rewards/rewards.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreatePickupDto } from './dto/create-pickup.dto';
import { UpdatePickupStatusDto } from './dto/update-pickup-status.dto';

// Points earned per kg of waste (by category)
const POINTS_PER_KG: Record<string, number> = {
  ORGANIC: 5,
  PLASTIC: 15,
  PAPER: 10,
  HAZARDOUS: 20,
  METAL: 12,
  GLASS: 8,
  ELECTRONIC: 25,
  MIXED: 5,
};

@Injectable()
export class PickupsService {
  constructor(
    private prisma: PrismaService,
    private assignmentService: CollectorAssignmentService,
    private rewardsService: RewardsService,
    private notificationsService: NotificationsService,
  ) {}

  async create(userId: string, dto: CreatePickupDto) {
    const pickup = await this.prisma.pickupRequest.create({
      data: {
        userId,
        wasteCategories: dto.wasteCategories,
        estimatedWeight: dto.estimatedWeight,
        scheduledAt: dto.scheduledAt ? new Date(dto.scheduledAt) : null,
        address: dto.address,
        latitude: dto.latitude,
        longitude: dto.longitude,
        ward: dto.ward,
        notes: dto.notes,
      },
      include: { user: { select: { name: true, phone: true } } },
    });

    // Auto-assign nearest available collector
    const collector = await this.assignmentService.assignNearestCollector(pickup);
    if (collector) {
      await this.prisma.pickupRequest.update({
        where: { id: pickup.id },
        data: { collectorId: collector.id, status: PickupStatus.ASSIGNED },
      });

      await this.notificationsService.notify(collector.userId, {
        type: 'NEW_JOB',
        title: 'New Pickup Job',
        titleNe: 'नयाँ पिकअप काम',
        body: `Pickup request at ${dto.address}`,
        bodyNe: `${dto.address} मा पिकअप अनुरोध`,
        data: { pickupId: pickup.id },
      });
    }

    await this.notificationsService.notify(userId, {
      type: 'PICKUP_CREATED',
      title: 'Pickup Requested!',
      titleNe: 'पिकअप अनुरोध गरियो!',
      body: collector
        ? 'A collector has been assigned. They\'ll be there soon.'
        : 'Your request is queued. A collector will be assigned shortly.',
      data: { pickupId: pickup.id },
    });

    return pickup;
  }

  async findAll(userId: string, role: UserRole, query: any) {
    const { status, page = 1, limit = 20 } = query;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (role === UserRole.HOUSEHOLD) where.userId = userId;
    if (role === UserRole.COLLECTOR) {
      const collector = await this.prisma.collector.findUnique({ where: { userId } });
      if (!collector) throw new NotFoundException('Collector profile not found');
      where.collectorId = collector.id;
    }
    if (status) where.status = status;

    const [data, total] = await Promise.all([
      this.prisma.pickupRequest.findMany({
        where,
        skip,
        take: +limit,
        orderBy: { createdAt: 'desc' },
        include: {
          user: { select: { name: true, phone: true, address: true } },
          collector: { include: { user: { select: { name: true, phone: true } } } },
          wasteEntries: true,
        },
      }),
      this.prisma.pickupRequest.count({ where }),
    ]);

    return { data, total, page: +page, limit: +limit, pages: Math.ceil(total / limit) };
  }

  async findOne(id: string, userId: string, role: UserRole) {
    const pickup = await this.prisma.pickupRequest.findUnique({
      where: { id },
      include: {
        user: { select: { name: true, phone: true } },
        collector: { include: { user: { select: { name: true, phone: true } } } },
        wasteEntries: true,
      },
    });

    if (!pickup) throw new NotFoundException('Pickup not found');

    // Access control
    if (role === UserRole.HOUSEHOLD && pickup.userId !== userId) {
      throw new ForbiddenException();
    }

    return pickup;
  }

  async updateStatus(id: string, userId: string, role: UserRole, dto: UpdatePickupStatusDto) {
    const pickup = await this.prisma.pickupRequest.findUnique({
      where: { id },
      include: { collector: true },
    });

    if (!pickup) throw new NotFoundException('Pickup not found');

    // Validate transitions
    const validTransitions = this.getValidTransitions(role);
    if (!validTransitions[pickup.status]?.includes(dto.status)) {
      throw new BadRequestException(
        `Cannot transition from ${pickup.status} to ${dto.status}`,
      );
    }

    const updateData: any = { status: dto.status };

    if (dto.status === PickupStatus.COLLECTED) {
      updateData.collectedAt = new Date();
      if (dto.proofPhotoUrl) updateData.proofPhotoUrl = dto.proofPhotoUrl;
      if (dto.actualWeight) updateData.actualWeight = dto.actualWeight;
    }

    if (dto.status === PickupStatus.COMPLETED) {
      updateData.completedAt = new Date();
      // Award reward points to user
      await this.processRewards(pickup);
    }

    if (dto.status === PickupStatus.CANCELLED) {
      updateData.cancellationReason = dto.cancellationReason;
    }

    const updated = await this.prisma.pickupRequest.update({
      where: { id },
      data: updateData,
    });

    // Notify user of status change
    const statusMessages: Record<string, { en: string; ne: string }> = {
      [PickupStatus.COLLECTOR_EN_ROUTE]: {
        en: 'Your collector is on the way!',
        ne: 'तपाईंको कलेक्टर आउँदैछन्!',
      },
      [PickupStatus.ARRIVED]: {
        en: 'Collector has arrived at your location',
        ne: 'कलेक्टर तपाईंको स्थानमा पुगिसक्नुभयो',
      },
      [PickupStatus.COMPLETED]: {
        en: `Pickup completed! You earned ${updated.rewardPoints} points 🌟`,
        ne: `पिकअप सम्पन्न भयो! तपाईंले ${updated.rewardPoints} पोइन्ट कमाउनुभयो 🌟`,
      },
    };

    const msg = statusMessages[dto.status];
    if (msg) {
      await this.notificationsService.notify(pickup.userId, {
        type: 'PICKUP_STATUS',
        title: 'Pickup Update',
        titleNe: 'पिकअप अपडेट',
        body: msg.en,
        bodyNe: msg.ne,
        data: { pickupId: id, status: dto.status },
      });
    }

    return updated;
  }

  private async processRewards(pickup: any) {
    // Calculate points based on waste categories
    let totalPoints = 10; // base points for completed pickup

    if (pickup.actualWeight && pickup.wasteCategories?.length) {
      const weightPerCategory = pickup.actualWeight / pickup.wasteCategories.length;
      for (const cat of pickup.wasteCategories) {
        totalPoints += Math.floor(weightPerCategory * (POINTS_PER_KG[cat] || 5));
      }
    }

    await Promise.all([
      this.prisma.pickupRequest.update({
        where: { id: pickup.id },
        data: { rewardPoints: totalPoints },
      }),
      this.rewardsService.addPoints(pickup.userId, totalPoints, 'EARNED', pickup.id),
    ]);
  }

  private getValidTransitions(role: UserRole): Record<string, PickupStatus[]> {
    if (role === UserRole.COLLECTOR) {
      return {
        [PickupStatus.ASSIGNED]: [PickupStatus.COLLECTOR_EN_ROUTE, PickupStatus.CANCELLED],
        [PickupStatus.COLLECTOR_EN_ROUTE]: [PickupStatus.ARRIVED],
        [PickupStatus.ARRIVED]: [PickupStatus.COLLECTED],
        [PickupStatus.COLLECTED]: [PickupStatus.COMPLETED],
      };
    }
    if (role === UserRole.HOUSEHOLD) {
      return {
        [PickupStatus.PENDING]: [PickupStatus.CANCELLED],
        [PickupStatus.ASSIGNED]: [PickupStatus.CANCELLED],
      };
    }
    // Admin can do anything
    return {};
  }
}
