import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Cron, CronExpression } from '@nestjs/schedule';
import dayjs from 'dayjs';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getWasteTrends(query: { city?: string; ward?: string; days?: number }) {
    const { city = 'Kathmandu', ward, days = 30 } = query;
    const from = dayjs().subtract(days, 'day').toDate();

    const where: any = { city, date: { gte: from } };
    if (ward) where.ward = ward;

    const data = await this.prisma.dailyAnalytics.findMany({
      where,
      orderBy: { date: 'asc' },
    });

    return { data, period: { from, to: new Date(), days } };
  }

  async getAreaStats(city = 'Kathmandu') {
    const thirtyDaysAgo = dayjs().subtract(30, 'day').toDate();

    const stats = await this.prisma.dailyAnalytics.groupBy({
      by: ['ward'],
      where: { city, date: { gte: thirtyDaysAgo }, ward: { not: null } },
      _sum: {
        totalWeightKg: true,
        organicKg: true,
        plasticKg: true,
        paperKg: true,
        completedPickups: true,
      },
      _avg: { activeHouseholds: true },
    });

    return stats.map(s => ({
      ward: s.ward,
      totalWeightKg: s._sum.totalWeightKg ?? 0,
      byCategory: {
        organic: s._sum.organicKg ?? 0,
        plastic: s._sum.plasticKg ?? 0,
        paper: s._sum.paperKg ?? 0,
      },
      completedPickups: s._sum.completedPickups ?? 0,
      avgActiveHouseholds: Math.round(s._avg.activeHouseholds ?? 0),
      recyclingRatePct: s._sum.totalWeightKg
        ? Math.round(
            (((s._sum.organicKg ?? 0) + (s._sum.plasticKg ?? 0) + (s._sum.paperKg ?? 0)) /
              s._sum.totalWeightKg) *
              100,
          )
        : 0,
    }));
  }

  async getDashboardKpis(city = 'Kathmandu') {
    const now = dayjs();
    const startOfMonth = now.startOf('month').toDate();

    const [monthly, allTime, activeUsers, activeCollectors] = await Promise.all([
      this.prisma.dailyAnalytics.aggregate({
        where: { city, date: { gte: startOfMonth } },
        _sum: { totalWeightKg: true, completedPickups: true, co2SavedKg: true },
      }),
      this.prisma.pickupRequest.aggregate({
        where: { status: 'COMPLETED' },
        _sum: { actualWeight: true },
        _count: { id: true },
      }),
      this.prisma.user.count({ where: { role: 'HOUSEHOLD', isActive: true } }),
      this.prisma.collector.count({ where: { isOnline: true } }),
    ]);

    return {
      thisMonth: {
        wasteCollectedKg: monthly._sum.totalWeightKg ?? 0,
        pickupsCompleted: monthly._sum.completedPickups ?? 0,
        co2SavedKg: monthly._sum.co2SavedKg ?? 0,
      },
      allTime: {
        wasteCollectedKg: allTime._sum.actualWeight ?? 0,
        pickupsCompleted: allTime._count.id,
      },
      platform: {
        activeHouseholds: activeUsers,
        activeCollectors,
      },
    };
  }

  /** Runs nightly at midnight to aggregate daily stats */
  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async aggregateDailyStats() {
    const yesterday = dayjs().subtract(1, 'day').startOf('day').toDate();
    const endOfYesterday = dayjs().subtract(1, 'day').endOf('day').toDate();

    const pickups = await this.prisma.pickupRequest.findMany({
      where: {
        completedAt: { gte: yesterday, lte: endOfYesterday },
        status: 'COMPLETED',
      },
      include: { wasteEntries: true },
    });

    // Group by ward
    const byWard = new Map<string, any>();

    for (const p of pickups) {
      const ward = p.ward ?? 'unknown';
      if (!byWard.has(ward)) {
        byWard.set(ward, {
          ward,
          totalPickups: 0,
          completedPickups: 0,
          totalWeightKg: 0,
          organicKg: 0,
          plasticKg: 0,
          paperKg: 0,
          hazardousKg: 0,
          metalKg: 0,
          userIds: new Set(),
          collectorIds: new Set(),
        });
      }

      const agg = byWard.get(ward);
      agg.completedPickups++;
      agg.totalPickups++;
      agg.userIds.add(p.userId);
      if (p.collectorId) agg.collectorIds.add(p.collectorId);

      for (const entry of p.wasteEntries) {
        agg.totalWeightKg += entry.weightKg;
        const key = `${entry.category.toLowerCase()}Kg`;
        if (key in agg) agg[key] += entry.weightKg;
      }
    }

    for (const [ward, data] of byWard) {
      const co2Saved = data.plasticKg * 1.5 + data.paperKg * 0.8 + data.organicKg * 0.4;
      await this.prisma.dailyAnalytics.upsert({
        where: { date_ward_city: { date: yesterday, ward, city: 'Kathmandu' } },
        update: { ...data, co2SavedKg: co2Saved, activeHouseholds: data.userIds.size, activeCollectors: data.collectorIds.size },
        create: {
          date: yesterday,
          ward,
          city: 'Kathmandu',
          ...data,
          co2SavedKg: co2Saved,
          activeHouseholds: data.userIds.size,
          activeCollectors: data.collectorIds.size,
        },
      });
    }
  }
}
