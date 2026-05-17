import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true, phone: true, name: true, email: true,
        avatarUrl: true, role: true, languagePref: true,
        pointsBalance: true, ward: true, city: true,
        address: true, createdAt: true,
      },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async update(id: string, data: { name?: string; email?: string; address?: string; ward?: string; languagePref?: string }) {
    return this.prisma.user.update({ where: { id }, data });
  }

  async findAll(query: { role?: string; page?: number; limit?: number }) {
    const { role, page = 1, limit = 20 } = query;
    const skip = (page - 1) * limit;
    const where: any = { deletedAt: null };
    if (role) where.role = role;
    const [data, total] = await Promise.all([
      this.prisma.user.findMany({ where, skip, take: +limit, orderBy: { createdAt: 'desc' } }),
      this.prisma.user.count({ where }),
    ]);
    return { data, total, page: +page, limit: +limit };
  }
}
