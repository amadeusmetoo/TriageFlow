
import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository.js';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
  ) {}

  async findGoogleUser(googleId: string) {
    const account =
      await this.usersRepository.findGoogleAccount(googleId);

    return account?.user ?? null;
  }

  async createGoogleUser(data: {
    googleId: string;
    email: string;
    name: string | null;
    image: string | null;
  }) {
    return this.usersRepository.createGoogleUser(data);
  }

  async findById(id: string) {
    return this.usersRepository.findById(id);
  }
}
