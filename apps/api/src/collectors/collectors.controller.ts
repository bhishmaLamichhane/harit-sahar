import { Controller, Get, Patch, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { CollectorsService } from './collectors.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('collectors')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller({ path: 'collectors', version: '1' })
export class CollectorsController {
  constructor(private readonly collectorsService: CollectorsService) {}

  @Get('profile')
  @Roles(UserRole.COLLECTOR)
  getProfile(@CurrentUser() userId: string) {
    return this.collectorsService.getProfile(userId);
  }

  @Patch('location')
  @Roles(UserRole.COLLECTOR)
  updateLocation(@CurrentUser() userId: string, @Body() body: { latitude: number; longitude: number }) {
    return this.collectorsService.updateLocation(userId, body.latitude, body.longitude);
  }

  @Patch('availability')
  @Roles(UserRole.COLLECTOR)
  setAvailability(@CurrentUser() userId: string, @Body() body: { isAvailable: boolean; isOnline: boolean }) {
    return this.collectorsService.setAvailability(userId, body.isAvailable, body.isOnline);
  }

  @Get('earnings')
  @Roles(UserRole.COLLECTOR)
  getEarnings(@CurrentUser() userId: string) {
    return this.collectorsService.getEarnings(userId);
  }
}
