import { Controller, Get, Post, Param, Query, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { MarketplaceService } from './marketplace.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('marketplace')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'marketplace', version: '1' })
export class MarketplaceController {
  constructor(private readonly marketplaceService: MarketplaceService) {}

  @Get('listings')
  getListings(@Query() query: any) {
    return this.marketplaceService.getListings(query);
  }

  @Get('listings/:id')
  getListing(@Param('id') id: string) {
    return this.marketplaceService.getListing(id);
  }

  @Post('orders')
  createOrder(@CurrentUser() userId: string, @Body() body: any) {
    return this.marketplaceService.createOrder(userId, body.items, body.deliveryAddress, body.paymentMethod);
  }

  @Get('orders')
  getOrders(@CurrentUser() userId: string) {
    return this.marketplaceService.getOrders(userId);
  }
}
