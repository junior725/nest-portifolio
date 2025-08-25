import { Global, Module } from '@nestjs/common';
import { JwtService } from '@/infrastructure/jwt/jwt.service';

@Global()
@Module({
  providers: [JwtService],
  exports: [JwtService],
})
export class JwtModule {}
