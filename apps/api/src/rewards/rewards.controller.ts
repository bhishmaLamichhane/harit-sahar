import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { IsString } from 'class-validator';

import { RewardsService } from './rewards.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

class RedeemDto {
  @IsString() rewardId: string;
}

@ApiTags('rewards')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'rewards', version: '1' })
export class RewardsController {
  constructor(private readonly rewardsService: RewardsService) {}

  @Get('balance')
  @ApiOperation({ summary: 'Get points balance and reward catalog' })
  getBalance(@CurrentUser() userId: string) {
    return this.rewardsService.getBalance(userId);
  }

  @Get('history')
  @ApiOperation({ summary: 'Get reward transaction history' })
  getHistory(
    @CurrentUser() userId: string,
    @Query('page') page = 1,
    @Query('limit') limit = 20,
  ) {
    return this.rewardsService.getHistory(userId, +page, +limit);
  }

  @Post('redeem')
  @ApiOperation({ summary: 'Redeem points for a reward' })
  redeem(@CurrentUser() userId: string, @Body() dto: RedeemDto) {
    return this.rewardsService.redeem(userId, dto.rewardId);
  }
}
