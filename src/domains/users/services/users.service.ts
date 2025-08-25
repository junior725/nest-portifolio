import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersRepository } from '@/domains/users/repositories/users.repository';
import { CreateUserDto } from '@/domains/users/dto/create.users.dto';
import { Prisma, Users } from '@prisma/client';
import { UpdateUserDto } from '../dto/update.users.dto';
import { JwtService } from '@/infrastructure/jwt/jwt.service';
import { AuthenticatedRequest } from '@/domains/auth/interfaces/auth.interface';
import { RedisUtilsService } from '@/shared/redis-utils/redis-utils.service';
import { ConfigService } from '@nestjs/config';
import { BcryptService } from '@/infrastructure/bcrypt/bcrypt.service';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService,
    private readonly redisUtilsService: RedisUtilsService,
    private readonly configService: ConfigService,
    private readonly bcryptService: BcryptService,
  ) {}

  async create(data: CreateUserDto): Promise<{ token: string }> {
    try {
      const hashedPassword = await this.bcryptService.hash(data.password);

      const user = await this.usersRepository.create({
        ...data,
        password: hashedPassword,
      });
      const token = await this.jwtService.encode(user);
      await this.redisUtilsService.createSession(user.id, token);
      return { token };
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new UnauthorizedException('Email already exists');
        }
      }
      throw new InternalServerErrorException('Internal server error');
    }
  }

  async update(
    user: AuthenticatedRequest,
    data: UpdateUserDto,
  ): Promise<{ token: string }> {
    try {
      const hashedPassword = data.password
        ? await this.bcryptService.hash(data.password)
        : undefined;

      const updatedUser = await this.usersRepository.update(user.id, {
        ...data,
        password: hashedPassword,
      });
      const token = await this.jwtService.encode(updatedUser);

      await this.redisUtilsService.createSession(updatedUser.id, token);

      return { token };
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException('User not found');
        }
      }
      throw new InternalServerErrorException('Internal server error');
    }
  }

  async findAll(): Promise<Users[]> {
    return await this.usersRepository.findAll();
  }

  async findOne(id: number): Promise<Users> {
    const user = await this.usersRepository.findOne(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async delete(id: number): Promise<Users> {
    try {
      const user = await this.usersRepository.delete(id);
      if (user) {
        await this.redisUtilsService.setStatusDeletedUser(id);
      }
      return user;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException('User not found');
        }
      }
      throw new InternalServerErrorException('Internal server error');
    }
  }
}
