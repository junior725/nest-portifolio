import { JwtService } from '@/infrastructure/jwt/jwt.service';
import { RedisUtilsService } from '@/shared/redis-utils/redis-utils.service';
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly redisUtilsService: RedisUtilsService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const { authorization } = request.headers;

    const token = authorization?.split(' ')[1];

    if (!token) {
      throw new UnauthorizedException('Token not found');
    }
    const user = await this.jwtService.verify(token as string);
    if (!user) {
      throw new UnauthorizedException('Invalid token');
    }
    const { isDeleted, isBlockedToken } =
      await this.redisUtilsService.checkDeleteAndBlocked(
        user.id,
        token as string,
      );

    if (isDeleted || isBlockedToken) {
      throw new UnauthorizedException('User deleted or token blocked');
    }

    request.user = {
      ...user,
      token,
    };

    return true;
  }
}
