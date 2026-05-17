import { Module } from '@nestjs/common';
import { RecyclersController } from './recyclers.controller';
import { RecyclersService } from './recyclers.service';

@Module({
  controllers: [RecyclersController],
  providers: [RecyclersService],
  exports: [RecyclersService],
})
export class RecyclersModule {}
