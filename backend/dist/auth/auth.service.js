var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service.js';
let AuthService = class AuthService {
    usersService;
    jwtService;
    constructor(usersService, jwtService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
    }
    async loginWithGoogle(profile) {
        let user = await this.usersService.findGoogleUser(profile.googleId);
        if (!user) {
            try {
                user = await this.usersService.createGoogleUser(profile);
            }
            catch (error) {
                const existingUser = await this.usersService.findGoogleUser(profile.googleId);
                if (existingUser) {
                    user = existingUser;
                }
                else if (error?.code === 'P2002') {
                    throw new ConflictException('An account with this email already exists. Sign in using its existing method first.');
                }
                else {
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
    async getUser(userId) {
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
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [UsersService,
        JwtService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map