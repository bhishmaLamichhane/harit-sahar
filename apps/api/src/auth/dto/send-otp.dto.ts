import { IsString, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SendOtpDto {
  @ApiProperty({ example: '+9779841234567', description: 'Nepal phone number' })
  @IsString()
  @Matches(/^(\+977|977|0)?[9][6-9]\d{8}$/, {
    message: 'Must be a valid Nepal mobile number',
  })
  phone: string;
}
