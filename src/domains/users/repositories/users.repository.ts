import { PrismaService } from '@/infrastructure/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '@/domains/users/dto/create.users.dto';
import { UpdateUserDto } from '@/domains/users/dto/update.users.dto';
import { Users } from '@prisma/client';

@Injectable()
export class UsersRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: CreateUserDto): Promise<Users> {
    return await this.prismaService.users.create({
      data: {
        ...data,
      },
    });
  }
  async update(id: number, data: UpdateUserDto): Promise<Users> {
    return this.prismaService.users.update({
      where: {
        id: id,
      },
      data: {
        ...data,
      },
    });
  }

  async findAll(): Promise<Users[]> {
    return await this.prismaService.users.findMany();
  }

  async findOne(id: number): Promise<Users | null> {
    return await this.prismaService.users.findUnique({
      where: {
        id: id,
      },
    });
  }

  async delete(id: number): Promise<Users> {
    return await this.prismaService.users.delete({
      where: {
        id: id,
      },
    });
  }
}
