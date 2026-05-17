import { Controller, Get, Patch, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { IsArray, IsString } from 'class-validator';

import { NotificationsService } from './notifications.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

class MarkReadDto {
  @IsArray() @IsString({ each: true }) ids: string[];
}

@ApiTags('notifications')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'notifications', version: '1' })
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get('unread')
  getUnread(@CurrentUser() userId: string) {
    return this.notificationsService.getUnread(userId);
  }

  @Patch('read')
  markRead(@CurrentUser() userId: string, @Body() dto: MarkReadDto) {
    return this.notificationsService.markRead(userId, dto.ids);
  }
}
