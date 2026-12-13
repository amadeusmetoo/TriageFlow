import { PrismaService } from '../prisma/prisma.service.js';
export declare class UsersRepository {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findGoogleAccount(googleId: string): Promise<({
        user: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string | null;
            email: string;
            image: string | null;
        };
    } & {
        id: string;
        provider: string;
        providerAccountId: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
    }) | null>;
    createGoogleUser(data: {
        googleId: string;
        email: string;
        name: string | null;
        image: string | null;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string | null;
        email: string;
        image: string | null;
    }>;
    findById(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string | null;
        email: string;
        image: string | null;
    } | null>;
}
