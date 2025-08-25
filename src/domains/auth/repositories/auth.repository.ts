import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/prisma/prisma.service';
import { Users } from '@prisma/client';

@Injectable()
export class AuthRepository {
  constructor(private readonly prismaService: PrismaService) {}

  findUser(email: string): Promise<Users | null> {
    return this.prismaService.users.findUnique({
      where: {
        email,
      },
    });
  }
}
