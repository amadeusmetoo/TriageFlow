var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-google-oauth20';
let GoogleStrategy = class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
    constructor(configService) {
        super({
            clientID: configService.getOrThrow('GOOGLE_CLIENT_ID'),
            clientSecret: configService.getOrThrow('GOOGLE_CLIENT_SECRET'),
            callbackURL: configService.getOrThrow('GOOGLE_CALLBACK_URL'),
            scope: ['openid', 'email', 'profile'],
            state: true,
        });
    }
    async validate(accessToken, refreshToken, profile) {
        const googleProfile = profile;
        const email = profile.emails?.[0]?.value;
        if (!email ||
            googleProfile._json?.email_verified !== true) {
            throw new UnauthorizedException('Google email is missing or not verified');
        }
        return {
            googleId: profile.id,
            email,
            name: profile.displayName || null,
            image: profile.photos?.[0]?.value || null,
        };
    }
};
GoogleStrategy = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], GoogleStrategy);
export { GoogleStrategy };
//# sourceMappingURL=google.strategy.js.map