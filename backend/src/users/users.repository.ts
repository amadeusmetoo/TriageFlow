
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findGoogleAccount(googleId: string) {
    return this.prisma.account.findUnique({
      where: {
        provider_providerAccountId: {
          provider: 'google',
          providerAccountId: googleId,
        },
      },
      include: {
        user: true,
      },
    });
  }

  async createGoogleUser(data: {
    googleId: string;
    email: string;
    name: string | null;
    image: string | null;
  }) {
    return this.prisma.user.create({
      data: {
        email: data.email,
        name: data.name,
        image: data.image,

        accounts: {
          create: {
            provider: 'google',
            providerAccountId: data.googleId,
          },
        },
      },
    });
  }

  async findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }
}
