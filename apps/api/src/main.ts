import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug'],
  });

  const configService = app.get(ConfigService);
  const port = configService.get<number>('APP_PORT', 4000);
  const nodeEnv = configService.get<string>('NODE_ENV', 'development');

  // ── Global prefix & versioning ─────────────────────────────────
  app.setGlobalPrefix('api');
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // ── CORS ───────────────────────────────────────────────────────
  app.enableCors({
    origin: [
      configService.get<string>('WEB_URL', 'http://localhost:3000'),
      'capacitor://localhost',   // Expo/Capacitor mobile
      'http://localhost:8081',   // Expo dev
    ],
    credentials: true,
  });

  // ── Global validation pipe ─────────────────────────────────────
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // ── Swagger (development only) ─────────────────────────────────
  if (nodeEnv !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('Harit Sahar API')
      .setDescription('Smart Waste Management & Recycling Platform — Nepal')
      .setVersion('1.0')
      .addBearerAuth()
      .addTag('auth', 'Authentication & OTP')
      .addTag('users', 'User profiles & management')
      .addTag('pickups', 'Waste pickup requests')
      .addTag('collectors', 'Collector operations')
      .addTag('rewards', 'Reward points & redemption')
      .addTag('recyclers', 'Recycler dashboard')
      .addTag('marketplace', 'Recycled products marketplace')
      .addTag('analytics', 'Waste analytics & reporting')
      .addTag('notifications', 'Push notifications')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document, {
      swaggerOptions: { persistAuthorization: true },
    });
    console.log(`📖 Swagger docs: http://localhost:${port}/api/docs`);
  }

  await app.listen(port);
  console.log(`
  ╔══════════════════════════════════════════════╗
  ║   🌿 Harit Sahar API                         ║
  ║   Environment : ${nodeEnv.padEnd(26)}║
  ║   Port        : ${String(port).padEnd(26)}║
  ╚══════════════════════════════════════════════╝
  `);
}

bootstrap();
