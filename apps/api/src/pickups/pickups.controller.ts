import {
  Controller, Get, Post, Patch, Body, Param,
  Query, UseGuards, HttpCode, HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { PickupStatus, UserRole } from '@prisma/client';

import { PickupsService } from './pickups.service';
import { CreatePickupDto } from './dto/create-pickup.dto';
import { UpdatePickupStatusDto } from './dto/update-pickup-status.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('pickups')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller({ path: 'pickups', version: '1' })
export class PickupsController {
  constructor(private readonly pickupsService: PickupsService) {}

  @Post()
  @Roles(UserRole.HOUSEHOLD)
  @ApiOperation({ summary: 'Create a waste pickup request' })
  create(@CurrentUser() userId: string, @Body() dto: CreatePickupDto) {
    return this.pickupsService.create(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List pickup requests (filtered by role)' })
  @ApiQuery({ name: 'status', enum: PickupStatus, required: false })
  @ApiQuery({ name: 'page', type: Number, required: false })
  @ApiQuery({ name: 'limit', type: Number, required: false })
  findAll(
    @CurrentUser() userId: string,
    @CurrentUser('role') role: UserRole,
    @Query() query: any,
  ) {
    return this.pickupsService.findAll(userId, role, query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a pickup by ID' })
  findOne(
    @Param('id') id: string,
    @CurrentUser() userId: string,
    @CurrentUser('role') role: UserRole,
  ) {
    return this.pickupsService.findOne(id, userId, role);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update pickup status (collector or user)' })
  updateStatus(
    @Param('id') id: string,
    @CurrentUser() userId: string,
    @CurrentUser('role') role: UserRole,
    @Body() dto: UpdatePickupStatusDto,
  ) {
    return this.pickupsService.updateStatus(id, userId, role, dto);
  }
}
