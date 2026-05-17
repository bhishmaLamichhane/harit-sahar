import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { ScheduleModule } from '@nestjs/schedule';
import { CacheModule } from '@nestjs/cache-manager';
import * as redisStore from 'cache-manager-redis-store';

import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PickupsModule } from './pickups/pickups.module';
import { CollectorsModule } from './collectors/collectors.module';
import { RewardsModule } from './rewards/rewards.module';
import { RecyclersModule } from './recyclers/recyclers.module';
import { MarketplaceModule } from './marketplace/marketplace.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [
    // ── Config ────────────────────────────────────────────────
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // ── Rate limiting ──────────────────────────────────────────
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        throttlers: [
          {
            ttl: config.get<number>('THROTTLE_TTL', 60) * 1000,
            limit: config.get<number>('THROTTLE_LIMIT', 100),
          },
        ],
      }),
    }),

    // ── Redis cache ────────────────────────────────────────────
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        store: redisStore as any,
        url: config.get<string>('REDIS_URL', 'redis://localhost:6379'),
        ttl: config.get<number>('REDIS_TTL', 3600),
      }),
    }),

    // ── Cron jobs ──────────────────────────────────────────────
    ScheduleModule.forRoot(),

    // ── Feature modules ────────────────────────────────────────
    PrismaModule,
    AuthModule,
    UsersModule,
    PickupsModule,
    CollectorsModule,
    RewardsModule,
    RecyclersModule,
    MarketplaceModule,
    AnalyticsModule,
    NotificationsModule,
  ],
})
export class AppModule {}
