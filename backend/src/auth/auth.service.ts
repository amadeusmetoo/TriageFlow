
import {
  ConflictException,
  Injectable,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service.js';
import { GoogleUserProfile } from './auth.types.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async loginWithGoogle(profile: GoogleUserProfile) {
    let user = await this.usersService.findGoogleUser(
      profile.googleId,
    );

    if (!user) {
      try {
        user = await this.usersService.createGoogleUser(profile);
      } catch (error) {
        // Another request may have created this account
        // at the same time.
        const existingUser =
          await this.usersService.findGoogleUser(
            profile.googleId,
          );

        if (existingUser) {
          user = existingUser;
        } else if (
          (error as { code?: string })?.code === 'P2002'
        ) {
          throw new ConflictException(
            'An account with this email already exists. Sign in using its existing method first.',
          );
        } else {
          throw error;
        }
      }
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
    });

    return {
      accessToken,

      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
      },
    };
  }

  async getUser(userId: string) {
    const user = await this.usersService.findById(userId);

    if (!user) {
      throw new ConflictException('User no longer exists');
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
    };
  }
}
