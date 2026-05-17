import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { RecyclersService } from './recyclers.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('recyclers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'recyclers', version: '1' })
export class RecyclersController {
  constructor(private readonly recyclersService: RecyclersService) {}

  @Get()
  findAll(@Query() query: any) {
    return this.recyclersService.findAll(query);
  }

  @Get('inventory')
  getInventory(@CurrentUser() userId: string) {
    return this.recyclersService.getInventory(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.recyclersService.findOne(id);
  }
}
