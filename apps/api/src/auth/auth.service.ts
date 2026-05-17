import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { OtpService } from './otp.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private usersService: UsersService,
    private otpService: OtpService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async sendOtp(phone: string): Promise<{ message: string }> {
    const normalizedPhone = this.normalizePhone(phone);
    const code = await this.otpService.generateOtp(normalizedPhone);

    // TODO: Integrate with Sparrow SMS / Ncell for Nepal
    // await this.smsService.send(normalizedPhone, `Your Harit Sahar OTP: ${code}`);

    // In dev mode return code in response
    if (this.configService.get('NODE_ENV') !== 'production') {
      return { message: `OTP sent (dev: ${code})` };
    }
    return { message: 'OTP sent successfully' };
  }

  async verifyOtp(phone: string, code: string): Promise<{
    accessToken: string;
    refreshToken: string;
    user: any;
    isNewUser: boolean;
  }> {
    const normalizedPhone = this.normalizePhone(phone);
    const isValid = await this.otpService.verifyOtp(normalizedPhone, code);

    if (!isValid) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    // Get or create user
    let user = await this.prisma.user.findUnique({
      where: { phone: normalizedPhone },
    });
    const isNewUser = !user;

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          phone: normalizedPhone,
          isVerified: true,
        },
      });
    } else {
      await this.prisma.user.update({
        where: { id: user.id },
        data: { isVerified: true },
      });
    }

    const tokens = await this.generateTokens(user.id, user.role);
    return { ...tokens, user, isNewUser };
  }

  async refreshToken(refreshToken: string): Promise<{
    accessToken: string;
    refreshToken: string;
  }> {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      });

      // Check if token is blacklisted
      const isBlacklisted = await this.cacheManager.get(`blacklist:${refreshToken}`);
      if (isBlacklisted) throw new UnauthorizedException('Token revoked');

      const user = await this.prisma.user.findUnique({ where: { id: payload.sub } });
      if (!user || !user.isActive) throw new UnauthorizedException();

      return this.generateTokens(user.id, user.role);
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async logout(userId: string, refreshToken: string): Promise<{ message: string }> {
    // Blacklist the refresh token in Redis
    const ttl = 7 * 24 * 60 * 60; // 7 days in seconds
    await this.cacheManager.set(`blacklist:${refreshToken}`, true, ttl);
    return { message: 'Logged out successfully' };
  }

  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        phone: true,
        name: true,
        email: true,
        avatarUrl: true,
        role: true,
        languagePref: true,
        pointsBalance: true,
        isVerified: true,
        ward: true,
        city: true,
        createdAt: true,
      },
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  private async generateTokens(userId: string, role: string) {
    const payload = { sub: userId, role };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        expiresIn: this.configService.get<string>('JWT_REFRESH_EXPIRES_IN', '7d'),
      }),
    ]);

    return { accessToken, refreshToken };
  }

  private normalizePhone(phone: string): string {
    // Normalize to +977XXXXXXXXXX format for Nepal
    const digits = phone.replace(/\D/g, '');
    if (digits.startsWith('977')) return `+${digits}`;
    if (digits.startsWith('0')) return `+977${digits.slice(1)}`;
    if (digits.length === 10) return `+977${digits}`;
    return `+${digits}`;
  }
}
