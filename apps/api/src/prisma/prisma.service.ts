import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }

  /** Soft-delete helper — sets deletedAt instead of removing rows */
  async softDelete(model: string, where: Record<string, unknown>) {
    return (this as any)[model].update({
      where,
      data: { deletedAt: new Date() },
    });
  }
}
