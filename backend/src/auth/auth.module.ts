
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';

import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

import { GoogleStrategy } from './strategies/google.strategy.js';

import { GoogleAuthGuard } from './guards/google-auth.guard.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';

import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [
    ConfigModule,

    UsersModule,

    PassportModule.register({
      session: false,
    }),

    JwtModule.registerAsync({
      imports: [ConfigModule],

      inject: [ConfigService],

      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>('JWT_SECRET'),

        signOptions: {
          expiresIn: '7d',
        },
      }),
    }),
  ],

  controllers: [AuthController],

  providers: [
    AuthService,
    GoogleStrategy,
    GoogleAuthGuard,
    JwtAuthGuard,
  ],

  exports: [AuthService, JwtAuthGuard],
})
export class AuthModule {}
