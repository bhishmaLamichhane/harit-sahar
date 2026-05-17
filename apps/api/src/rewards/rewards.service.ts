import { Injectable, BadRequestException } from '@nestjs/common';
import { RewardType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

// Redemption catalog
export const REWARD_CATALOG = [
  { id: 'discount_50', label: 'NPR 50 Discount', labelNe: 'NPR 50 छुट', cost: 500, type: 'discount' },
  { id: 'free_pickup', label: 'Free Pickup Request', labelNe: 'निःशुल्क पिकअप', cost: 800, type: 'service' },
  { id: 'electricity_100', label: 'NPR 100 Electricity Credit', labelNe: 'NPR 100 बिजुली क्रेडिट', cost: 1200, type: 'utility' },
  { id: 'plant_tree', label: 'Plant a Tree in Your Name', labelNe: 'तपाईंको नाममा रुख रोप्नुस्', cost: 200, type: 'impact' },
  { id: 'cash_200', label: 'NPR 200 Cash (eSewa/Khalti)', labelNe: 'NPR 200 नगद', cost: 2500, type: 'cash' },
];

@Injectable()
export class RewardsService {
  constructor(private prisma: PrismaService) {}

  async addPoints(
    userId: string,
    points: number,
    type: RewardType,
    reference?: string,
    description?: string,
  ) {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: { pointsBalance: { increment: points } },
      select: { pointsBalance: true },
    });

    await this.prisma.rewardTransaction.create({
      data: {
        userId,
        points,
        type,
        reference,
        description: description ?? this.defaultDescription(type, points),
        balanceAfter: user.pointsBalance,
      },
    });

    return { newBalance: user.pointsBalance };
  }

  async redeem(userId: string, rewardId: string) {
    const item = REWARD_CATALOG.find(r => r.id === rewardId);
    if (!item) throw new BadRequestException('Invalid reward item');

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { pointsBalance: true },
    });

    if (!user || user.pointsBalance < item.cost) {
      throw new BadRequestException(
        `Insufficient points. Required: ${item.cost}, Available: ${user?.pointsBalance ?? 0}`,
      );
    }

    const updated = await this.prisma.user.update({
      where: { id: userId },
      data: { pointsBalance: { decrement: item.cost } },
      select: { pointsBalance: true },
    });

    await this.prisma.rewardTransaction.create({
      data: {
        userId,
        points: -item.cost,
        type: RewardType.REDEEMED,
        reference: rewardId,
        description: `Redeemed: ${item.label}`,
        balanceAfter: updated.pointsBalance,
      },
    });

    return { success: true, reward: item, newBalance: updated.pointsBalance };
  }

  async getBalance(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { pointsBalance: true },
    });
    return { balance: user?.pointsBalance ?? 0, catalog: REWARD_CATALOG };
  }

  async getHistory(userId: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.rewardTransaction.findMany({
        where: { userId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.rewardTransaction.count({ where: { userId } }),
    ]);
    return { data, total, page, limit };
  }

  private defaultDescription(type: RewardType, points: number): string {
    const map: Record<RewardType, string> = {
      EARNED: `Earned ${points} points for waste recycling`,
      REDEEMED: `Redeemed ${Math.abs(points)} points`,
      EXPIRED: `${Math.abs(points)} points expired`,
      BONUS: `Bonus ${points} points awarded`,
    };
    return map[type];
  }
}
