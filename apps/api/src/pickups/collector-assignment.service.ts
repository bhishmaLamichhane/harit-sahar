import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

// Haversine formula — distance in km between two lat/lng points
function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

@Injectable()
export class CollectorAssignmentService {
  private readonly MAX_RADIUS_KM = 5; // search radius
  private readonly MAX_ACTIVE_JOBS = 3; // max concurrent jobs per collector

  constructor(private prisma: PrismaService) {}

  /**
   * Assign the best available collector to a pickup request.
   * Priority: proximity → active job load → rating
   */
  async assignNearestCollector(pickup: {
    id: string;
    latitude: number;
    longitude: number;
    ward?: string | null;
    wasteCategories: any[];
  }) {
    const collectors = await this.prisma.collector.findMany({
      where: {
        isAvailable: true,
        isOnline: true,
        latitude: { not: null },
        longitude: { not: null },
      },
      include: {
        pickupJobs: {
          where: {
            status: {
              in: ['ASSIGNED', 'COLLECTOR_EN_ROUTE', 'ARRIVED', 'COLLECTED'],
            },
          },
        },
      },
    });

    // Score each collector
    const scored = collectors
      .filter(c => c.pickupJobs.length < this.MAX_ACTIVE_JOBS)
      .map(collector => {
        const distance = haversineDistance(
          pickup.latitude,
          pickup.longitude,
          collector.latitude!,
          collector.longitude!,
        );
        return { collector, distance };
      })
      .filter(({ distance }) => distance <= this.MAX_RADIUS_KM)
      .sort((a, b) => {
        // Primary: distance; secondary: active job count; tertiary: rating
        if (Math.abs(a.distance - b.distance) > 0.2) return a.distance - b.distance;
        const loadDiff = a.collector.pickupJobs.length - b.collector.pickupJobs.length;
        if (loadDiff !== 0) return loadDiff;
        return b.collector.rating - a.collector.rating;
      });

    return scored[0]?.collector ?? null;
  }
}
