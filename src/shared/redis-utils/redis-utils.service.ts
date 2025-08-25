import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RedisService as RedisServiceInfra } from '@/infrastructure/redis/redis.service';

@Injectable()
export class RedisUtilsService {
  constructor(
    private readonly redisService: RedisServiceInfra,
    private readonly configService: ConfigService,
  ) {}

  async createSession(userId: number, token: string): Promise<void> {
    const oldToken = await this.redisService.get(`user:${userId}:token`);
    if (oldToken) {
      const ttlInSeconds = await this.redisService.ttl(`user:${userId}:token`);
      await this.blockSession(oldToken, ttlInSeconds);
    }
    await this.redisService.set(
      `user:${userId}:token`,
      token,
      'EX',
      this.configService.get<number>('JWT_EXPIRATION_TIME') ?? 60 * 60 * 24,
    );
  }

  private async blockSession(token: string, expiration: number) {
    await this.redisService.set(`blocked:${token}`, 'true', 'EX', expiration);
  }

  async setStatusDeletedUser(id: number) {
    await this.redisService.set(
      `deleted:${id}`,
      'true',
      'EX',
      this.configService.get<number>('REDIS_EXPIRATION') ?? 86400,
    );
  }

  async checkDeleteAndBlocked(userId: number, token: string) {
    const isDeleted = await this.redisService.exists(`deleted:${userId}`);
    const isBlockedToken = await this.redisService.exists(`blocked:${token}`);
    return {
      isDeleted,
      isBlockedToken,
    };
  }
}
