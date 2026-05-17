import { Module } from '@nestjs/common';
import { PickupsController } from './pickups.controller';
import { PickupsService } from './pickups.service';
import { CollectorAssignmentService } from './collector-assignment.service';
import { RewardsModule } from '../rewards/rewards.module';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [RewardsModule, NotificationsModule],
  controllers: [PickupsController],
  providers: [PickupsService, CollectorAssignmentService],
  exports: [PickupsService],
})
export class PickupsModule {}
