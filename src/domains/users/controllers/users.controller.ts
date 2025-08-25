import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from '@/domains/users/services/users.service';
import { CreateUserDto } from '@/domains/users/dto/create.users.dto';
import { UpdateUserDto } from '@/domains/users/dto/update.users.dto';

import { Users } from '@prisma/client';
import { AuthGuard } from '@/domains/auth/guards/auth.guard';
import { AuthenticatedRequest } from '@/domains/auth/interfaces/auth.interface';
import { AdminGuard } from '@/domains/auth/guards/admin.guard';
import { ApiOkResponse } from '@nestjs/swagger';
import { TokenProperty } from '@/shared/schemas-properties/token.property';
import { UserProperty } from '@/shared/schemas-properties/user.property';
import { Throttle } from '@nestjs/throttler';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Throttle({
    default: {
      ttl: 60000,
      limit: 1,
    },
  })
  @ApiOkResponse({
    description: 'Create and return a token to be used in the session',
    schema: TokenProperty,
  })
  async create(@Body() data: CreateUserDto): Promise<{ token: string }> {
    return await this.usersService.create(data);
  }

  @Patch()
  @UseGuards(AuthGuard)
  @ApiOkResponse({
    description: 'Update and return a token to be used in the session',
    schema: TokenProperty,
  })
  @Throttle({
    default: {
      ttl: 60000,
      limit: 10,
    },
  })
  update(
    @Body() data: UpdateUserDto,
    @Request() req: { user: AuthenticatedRequest },
  ): Promise<{ token: string }> {
    return this.usersService.update(req.user, data);
  }

  @Get()
  @UseGuards(AdminGuard)
  @ApiOkResponse({
    description: 'Return all users',
    schema: {
      type: 'array',
      items: UserProperty,
    },
  })
  findAll(): Promise<Users[]> {
    return this.usersService.findAll();
  }

  @Get(':id')
  @UseGuards(AdminGuard)
  @ApiOkResponse({
    description: 'Return a user',
    schema: UserProperty,
  })
  findOne(@Param('id') id: number): Promise<Users> {
    return this.usersService.findOne(id);
  }

  @Delete(':id')
  @UseGuards(AdminGuard)
  @ApiOkResponse({
    description: 'Delete a user',
    schema: UserProperty,
  })
  delete(@Param('id') id: number): Promise<Users> {
    return this.usersService.delete(id);
  }
}
