import { JwtService } from '@/infrastructure/jwt/jwt.service';
import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ROLES } from '@prisma/client';
import { RedisUtilsService } from '@/shared/redis-utils/redis-utils.service';

@Injectable()
export class AdminGuard implements CanActivate {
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
    if (user.role !== ROLES.ADMIN) {
      throw new ForbiddenException('You are not admin');
    }

    const { isDeleted, isBlockedToken } =
      await this.redisUtilsService.checkDeleteAndBlocked(
        user.id,
        token as string,
      );

    if (isDeleted || isBlockedToken) {
      throw new UnauthorizedException('User deleted or token blocked');
    }

    return true;
  }
}
