import { Module } from '@nestjs/common';
import { UsersService } from '@/domains/users/services/users.service';
import { UsersController } from '@/domains/users/controllers/users.controller';
import { UsersRepository } from './repositories/users.repository';

@Module({
  providers: [UsersService, UsersRepository],
  controllers: [UsersController],
})
export class UsersModule {}
