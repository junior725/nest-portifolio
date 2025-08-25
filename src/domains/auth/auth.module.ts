import { Module } from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { AuthController } from './controllers/auth.controller';
import { AuthRepository } from './repositories/auth.repository';

@Module({
  imports: [],
  providers: [AuthService, AuthRepository],
  controllers: [AuthController],
})
export class AuthModule {}
