import { Injectable, Logger, OnApplicationShutdown } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService extends Redis implements OnApplicationShutdown {
  private readonly logger = new Logger(RedisService.name);

  constructor() {
    super({
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT),
      password: process.env.REDIS_PASSWORD,
      retryStrategy: () => null,
      reconnectOnError: () => false,
    });
    super.on('connect', () => {
      this.logger.log('Redis connected');
    });
    super.on('error', (err) => {
      this.logger.error('Redis error', err);
    });
    super.on('end', () => {
      this.logger.log('Redis disconnected');
    });
    super.on('reconnecting', () => {
      this.logger.log('Redis reconnecting');
    });
  }
  async onApplicationShutdown(signal?: string) {
    this.logger.log(`Redis service shutdown with signal ${signal}`);
    try {
      await this.quit();
    } catch (error) {
      this.logger.error('Redis quit error', error);
    }
  }
}
