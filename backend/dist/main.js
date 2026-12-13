import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import passport from 'passport';
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:3000';
    const isProduction = process.env.NODE_ENV === 'production';
    const oauthStateSecret = process.env.OAUTH_STATE_SECRET;
    if (!oauthStateSecret) {
        throw new Error('OAUTH_STATE_SECRET is missing');
    }
    app.enableCors({
        origin: frontendUrl,
        credentials: true,
    });
    app.use(cookieParser());
    app.use(session({
        name: 'oauth_state',
        secret: oauthStateSecret,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: isProduction,
            sameSite: 'lax',
            maxAge: 10 * 60 * 1000,
        },
    }));
    app.use(passport.initialize());
    const port = process.env.PORT || 8000;
    await app.listen(port);
}
bootstrap();
//# sourceMappingURL=main.js.map