import { ConfigService } from '@nestjs/config';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service.js';
import { GoogleUserProfile, JwtPayload } from './auth.types.js';
type GoogleRequest = Request & {
    user: GoogleUserProfile;
};
type AuthenticatedRequest = Request & {
    user: JwtPayload;
};
export declare class AuthController {
    private readonly authService;
    private readonly configService;
    constructor(authService: AuthService, configService: ConfigService);
    googleLogin(): void;
    googleCallback(req: GoogleRequest, res: Response): Promise<void>;
    getMe(req: AuthenticatedRequest): Promise<{
        id: string;
        name: string | null;
        email: string;
        image: string | null;
    }>;
    logout(res: Response): {
        message: string;
    };
}
export {};
