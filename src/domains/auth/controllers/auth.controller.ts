import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from '@/domains/auth/services/auth.service';
import { AuthDto } from '@/domains/auth/dto/auth.dto';
import { AuthGuard } from '@/domains/auth/guards/auth.guard';
import { AuthenticatedRequest } from '@/domains/auth/interfaces/auth.interface';
import { ApiOkResponse } from '@nestjs/swagger';
import { SessionProperty } from '@/shared/schemas-properties/session.property';
import { TokenProperty } from '@/shared/schemas-properties/token.property';
import { Throttle } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post()
  @ApiOkResponse({
    description:
      'Create a session and return a token to be used in the session',
    schema: TokenProperty,
  })
  async signIn(@Body() data: AuthDto) {
    const token = await this.authService.signIn(data);
    return { token };
  }
  @Get()
  @UseGuards(AuthGuard)
  @ApiOkResponse({
    description: 'Return user data of session',
    schema: SessionProperty,
  })
  @Throttle({
    default: {
      ttl: 20000,
      limit: 25,
    },
  })
  isAuthenticated(@Request() req: { user: AuthenticatedRequest }) {
    return req.user;
  }
}
