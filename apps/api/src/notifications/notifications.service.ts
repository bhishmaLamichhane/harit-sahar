import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface NotificationPayload {
  type: string;
  title: string;
  titleNe?: string;
  body: string;
  bodyNe?: string;
  data?: Record<string, any>;
}

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(private prisma: PrismaService) {}

  async notify(userId: string, payload: NotificationPayload) {
    try {
      // 1. Persist notification to DB
      await this.prisma.notification.create({
        data: {
          userId,
          type: payload.type,
          title: payload.title,
          titleNe: payload.titleNe,
          body: payload.body,
          bodyNe: payload.bodyNe,
          data: payload.data,
        },
      });

      // 2. Send via FCM (Firebase Cloud Messaging)
      // TODO: Integrate Firebase Admin SDK
      // const userTokens = await this.getFcmTokens(userId);
      // if (userTokens.length > 0) {
      //   await admin.messaging().sendMulticast({ tokens: userTokens, notification: { title, body } });
      // }

      this.logger.log(`Notification sent to user ${userId}: ${payload.type}`);
    } catch (error) {
      this.logger.error(`Failed to send notification to ${userId}`, error);
    }
  }

  async getUnread(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId, readAt: null },
      orderBy: { sentAt: 'desc' },
      take: 50,
    });
  }

  async markRead(userId: string, notificationIds: string[]) {
    await this.prisma.notification.updateMany({
      where: { userId, id: { in: notificationIds } },
      data: { readAt: new Date() },
    });
    return { success: true };
  }
}
