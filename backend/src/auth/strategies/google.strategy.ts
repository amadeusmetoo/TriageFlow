
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, Profile } from 'passport-google-oauth20';
import { GoogleUserProfile } from '../auth.types.js';

@Injectable()
export class GoogleStrategy extends PassportStrategy(
  Strategy,
  'google',
) {
  constructor(configService: ConfigService) {
    super({
      clientID: configService.getOrThrow<string>(
        'GOOGLE_CLIENT_ID',
      ),

      clientSecret: configService.getOrThrow<string>(
        'GOOGLE_CLIENT_SECRET',
      ),

      callbackURL: configService.getOrThrow<string>(
        'GOOGLE_CALLBACK_URL',
      ),

      scope: ['openid', 'email', 'profile'],

      state: true,
    });
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: Profile,
  ): Promise<GoogleUserProfile> {
    const googleProfile = profile as Profile & {
      _json?: {
        email_verified?: boolean;
      };
    };

    const email = profile.emails?.[0]?.value;

    if (
      !email ||
      googleProfile._json?.email_verified !== true
    ) {
      throw new UnauthorizedException(
        'Google email is missing or not verified',
      );
    }

    return {
      googleId: profile.id,
      email,
      name: profile.displayName || null,
      image: profile.photos?.[0]?.value || null,
    };
  }
}
