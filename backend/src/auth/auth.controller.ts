
import {
  Controller,
  Get,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import type { Request, Response } from 'express';

import { AuthService } from './auth.service.js';
import { GoogleAuthGuard } from './guards/google-auth.guard.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';

import {
  GoogleUserProfile,
  JwtPayload,
} from './auth.types.js';

type GoogleRequest = Request & {
  user: GoogleUserProfile;
};

type AuthenticatedRequest = Request & {
  user: JwtPayload;
};

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  // Step 1: Redirect user to Google
  @Get('google')
  @UseGuards(GoogleAuthGuard)
  googleLogin() {}

  // Step 2: Google redirects here after authentication
  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  async googleCallback(
    @Req() req: GoogleRequest,
    @Res() res: Response,
  ) {
    const result = await this.authService.loginWithGoogle(
      req.user,
    );

    const isProduction =
      this.configService.get('NODE_ENV') === 'production';

    res.cookie('access_token', result.accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const frontendUrl =
      this.configService.getOrThrow<string>('FRONTEND_URL');

    return res.redirect(`${frontendUrl}/dashboard`);
  }

  // Get currently authenticated user
  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getMe(@Req() req: AuthenticatedRequest) {
    return this.authService.getUser(req.user.sub);
  }

  // Logout
  @Post("logout")
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie("access_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return { message: "Logged out successfully" };
  }
}
