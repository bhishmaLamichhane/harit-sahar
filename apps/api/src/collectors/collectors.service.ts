import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CollectorsService {
  constructor(private prisma: PrismaService) {}

  async getProfile(userId: string) {
    const collector = await this.prisma.collector.findUnique({
      where: { userId },
      include: { user: { select: { name: true, phone: true, avatarUrl: true } } },
    });
    if (!collector) throw new NotFoundException('Collector profile not found');
    return collector;
  }

  async updateLocation(userId: string, lat: number, lng: number) {
    return this.prisma.collector.update({
      where: { userId },
      data: { latitude: lat, longitude: lng, lastLocationAt: new Date() },
    });
  }

  async setAvailability(userId: string, isAvailable: boolean, isOnline: boolean) {
    return this.prisma.collector.update({
      where: { userId },
      data: { isAvailable, isOnline },
    });
  }

  async getEarnings(userId: string) {
    const collector = await this.prisma.collector.findUnique({ where: { userId } });
    if (!collector) throw new NotFoundException();

    const [today, thisWeek, thisMonth] = await Promise.all([
      this.prisma.collectorEarning.aggregate({
        where: { collectorId: collector.id, date: { gte: new Date(new Date().setHours(0,0,0,0)) } },
        _sum: { amount: true },
      }),
      this.prisma.collectorEarning.aggregate({
        where: { collectorId: collector.id, date: { gte: new Date(Date.now() - 7 * 86400000) } },
        _sum: { amount: true },
      }),
      this.prisma.collectorEarning.aggregate({
        where: { collectorId: collector.id, date: { gte: new Date(new Date().setDate(1)) } },
        _sum: { amount: true },
      }),
    ]);

    return {
      today: today._sum.amount ?? 0,
      thisWeek: thisWeek._sum.amount ?? 0,
      thisMonth: thisMonth._sum.amount ?? 0,
      allTime: collector.totalEarnings,
    };
  }
}
