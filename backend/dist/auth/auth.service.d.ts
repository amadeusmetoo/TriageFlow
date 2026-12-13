import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service.js';
import { GoogleUserProfile } from './auth.types.js';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    loginWithGoogle(profile: GoogleUserProfile): Promise<{
        accessToken: string;
        user: {
            id: string;
            name: string | null;
            email: string;
            image: string | null;
        };
    }>;
    getUser(userId: string): Promise<{
        id: string;
        name: string | null;
        email: string;
        image: string | null;
    }>;
}
