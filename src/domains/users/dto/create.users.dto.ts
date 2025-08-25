import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'John Doe', description: 'Name' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  @MinLength(3)
  name: string;

  @ApiProperty({ example: 'johndoe@example.com', description: 'Email' })
  @IsNotEmpty()
  @IsEmail()
  @MaxLength(100)
  @MinLength(11)
  email: string;

  @ApiProperty({ example: '12345678', description: 'Password' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  @MinLength(8)
  password: string;
}
