import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PaymentMethod, PaymentStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MarketplaceService {
  constructor(private prisma: PrismaService) {}

  async getListings(query: { category?: string; page?: number; limit?: number }) {
    const { category, page = 1, limit = 24 } = query;
    const skip = (page - 1) * limit;
    const where: any = { isActive: true };
    if (category) where.category = category;
    const [data, total] = await Promise.all([
      this.prisma.marketplaceListing.findMany({
        where, skip, take: +limit,
        include: { recycler: { select: { businessName: true, city: true } } },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.marketplaceListing.count({ where }),
    ]);
    return { data, total, page: +page, limit: +limit };
  }

  async getListing(id: string) {
    const listing = await this.prisma.marketplaceListing.findUnique({
      where: { id },
      include: { recycler: { select: { businessName: true, address: true, city: true } } },
    });
    if (!listing) throw new NotFoundException('Listing not found');
    return listing;
  }

  async createOrder(buyerId: string, items: { listingId: string; quantity: number }[], deliveryAddress: string, paymentMethod: PaymentMethod) {
    // Validate all listings and calculate total
    let totalAmount = 0;
    const orderItems: any[] = [];

    for (const item of items) {
      const listing = await this.prisma.marketplaceListing.findUnique({ where: { id: item.listingId } });
      if (!listing || !listing.isActive) throw new BadRequestException(`Listing ${item.listingId} not available`);
      if (listing.stockQuantity < item.quantity) throw new BadRequestException(`Insufficient stock for ${listing.productName}`);

      const subtotal = listing.pricePerUnit * item.quantity;
      totalAmount += subtotal;
      orderItems.push({ listingId: item.listingId, quantity: item.quantity, unitPrice: listing.pricePerUnit, subtotal });
    }

    const order = await this.prisma.order.create({
      data: {
        buyerId, totalAmount, deliveryAddress, paymentMethod,
        items: { create: orderItems },
      },
      include: { items: true },
    });

    // TODO: Initiate eSewa/Khalti payment and return redirect URL
    return { order, paymentUrl: `/api/v1/payments/initiate/${order.id}` };
  }

  async getOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { buyerId: userId },
      include: { items: { include: { listing: { select: { productName: true, unit: true } } } } },
      orderBy: { createdAt: 'desc' },
    });
  }
}
