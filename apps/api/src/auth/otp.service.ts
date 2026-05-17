import { Injectable, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@Injectable()
export class OtpService {
  private readonly OTP_TTL = 5 * 60; // 5 minutes in seconds
  private readonly OTP_PREFIX = 'otp:';

  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}

  async generateOtp(phone: string): Promise<string> {
    // 6-digit OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    await this.cacheManager.set(`${this.OTP_PREFIX}${phone}`, code, this.OTP_TTL);
    return code;
  }

  async verifyOtp(phone: string, code: string): Promise<boolean> {
    const stored = await this.cacheManager.get<string>(`${this.OTP_PREFIX}${phone}`);
    if (!stored || stored !== code) return false;

    // Delete OTP after successful verification (one-time use)
    await this.cacheManager.del(`${this.OTP_PREFIX}${phone}`);
    return true;
  }
}
