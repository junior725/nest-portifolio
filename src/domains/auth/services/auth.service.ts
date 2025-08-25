import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthDto } from '../dto/auth.dto';
import { AuthRepository } from '@/domains/auth/repositories/auth.repository';
import { BcryptService } from '@/infrastructure/bcrypt/bcrypt.service';
import { JwtService } from '@/infrastructure/jwt/jwt.service';
import { RedisUtilsService } from '@/shared/redis-utils/redis-utils.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly bcryptService: BcryptService,
    private readonly jwtService: JwtService,
    private readonly redisUtilsService: RedisUtilsService,
  ) {}

  async signIn(data: AuthDto): Promise<string> {
    const user = await this.authRepository.findUser(data.email);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const isPasswordValid = await this.bcryptService.compare(
      data.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('Credentials Invalid');
    }
    const token = await this.jwtService.encode(user);

    await this.redisUtilsService.createSession(user.id, token);

    return token;
  }
}
