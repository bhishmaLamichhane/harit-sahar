import {
  IsArray, IsEnum, IsNumber, IsOptional, IsString,
  IsDateString, Min, Max, ArrayMinSize,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { WasteCategory } from '@prisma/client';

export class CreatePickupDto {
  @ApiProperty({ enum: WasteCategory, isArray: true, example: ['PLASTIC', 'PAPER'] })
  @IsArray()
  @ArrayMinSize(1)
  @IsEnum(WasteCategory, { each: true })
  wasteCategories: WasteCategory[];

  @ApiPropertyOptional({ example: 5.5, description: 'Estimated weight in kg' })
  @IsOptional()
  @IsNumber()
  @Min(0.1)
  @Max(500)
  estimatedWeight?: number;

  @ApiPropertyOptional({ example: '2026-05-05T09:00:00Z', description: 'Scheduled pickup time (null = ASAP)' })
  @IsOptional()
  @IsDateString()
  scheduledAt?: string;

  @ApiProperty({ example: 'House 42, Baneshwor, Kathmandu' })
  @IsString()
  address: string;

  @ApiProperty({ example: 27.7024 })
  @IsNumber()
  latitude: number;

  @ApiProperty({ example: 85.3174 })
  @IsNumber()
  longitude: number;

  @ApiPropertyOptional({ example: '10' })
  @IsOptional()
  @IsString()
  ward?: string;

  @ApiPropertyOptional({ example: 'Please call before arriving' })
  @IsOptional()
  @IsString()
  notes?: string;
}
