import { Global, Module } from '@nestjs/common';
import { RedisUtilsService } from './redis-utils.service';

@Global()
@Module({
  providers: [RedisUtilsService],
  exports: [RedisUtilsService],
})
export class RedisUtilsModule {}
