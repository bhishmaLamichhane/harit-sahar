import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';

import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('analytics')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller({ path: 'analytics', version: '1' })
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('dashboard')
  @Roles(UserRole.ADMIN, UserRole.MUNICIPALITY)
  @ApiOperation({ summary: 'Platform-wide KPI dashboard' })
  getDashboard(@Query('city') city?: string) {
    return this.analyticsService.getDashboardKpis(city);
  }

  @Get('waste-trends')
  @Roles(UserRole.ADMIN, UserRole.MUNICIPALITY)
  @ApiOperation({ summary: 'Daily waste collection trends' })
  @ApiQuery({ name: 'days', type: Number, required: false })
  @ApiQuery({ name: 'ward', type: String, required: false })
  getWasteTrends(@Query() query: { city?: string; ward?: string; days?: number }) {
    return this.analyticsService.getWasteTrends(query);
  }

  @Get('area-stats')
  @Roles(UserRole.ADMIN, UserRole.MUNICIPALITY)
  @ApiOperation({ summary: 'Ward-level waste statistics' })
  getAreaStats(@Query('city') city?: string) {
    return this.analyticsService.getAreaStats(city);
  }
}
