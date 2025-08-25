import {
  Injectable,
  InternalServerErrorException,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService as JwtServiceNest } from '@nestjs/jwt';
import { Users } from '@prisma/client';
@Injectable()
export class JwtService {
  private readonly logger = new Logger(JwtService.name);

  constructor(
    private readonly jwtService: JwtServiceNest,
    private readonly configService: ConfigService,
  ) {}

  async encode(data: Users): Promise<string> {
    try {
      return await this.jwtService.signAsync(data, {
        secret: this.configService.get<string>('JWT_SECRET'),
        expiresIn: this.configService.get<string>('JWT_EXPIRES_IN'),
      });
    } catch (error) {
      this.logger.error('Error encoding JWT', error);
      throw new InternalServerErrorException('Error encoding JWT');
    }
  }

  async verify(token: string): Promise<Users> {
    try {
      return await this.jwtService.verifyAsync(token, {
        secret: this.configService.get<string>('JWT_SECRET'),
      });
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
