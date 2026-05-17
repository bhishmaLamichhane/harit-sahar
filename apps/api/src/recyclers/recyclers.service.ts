import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RecyclersService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: { category?: string; city?: string }) {
    const where: any = { isActive: true };
    if (query.category) where.acceptedTypes = { has: query.category };
    if (query.city) where.city = query.city;
    return this.prisma.recycler.findMany({
      where,
      include: { user: { select: { name: true, phone: true } } },
      orderBy: { businessName: 'asc' },
    });
  }

  async findOne(id: string) {
    const recycler = await this.prisma.recycler.findUnique({
      where: { id },
      include: { listings: { where: { isActive: true } } },
    });
    if (!recycler) throw new NotFoundException('Recycler not found');
    return recycler;
  }

  async getInventory(userId: string) {
    const recycler = await this.prisma.recycler.findUnique({ where: { userId } });
    if (!recycler) throw new NotFoundException();
    return this.prisma.wasteEntry.findMany({
      where: { recyclerId: recycler.id },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }
}
