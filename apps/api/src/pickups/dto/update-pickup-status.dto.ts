import { IsEnum, IsOptional, IsString, IsNumber } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PickupStatus } from '@prisma/client';

export class UpdatePickupStatusDto {
  @ApiProperty({ enum: PickupStatus })
  @IsEnum(PickupStatus)
  status: PickupStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  proofPhotoUrl?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsNumber()
  actualWeight?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  cancellationReason?: string;
}
