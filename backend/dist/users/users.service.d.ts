import { UsersRepository } from './users.repository.js';
export declare class UsersService {
    private readonly usersRepository;
    constructor(usersRepository: UsersRepository);
    findGoogleUser(googleId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string | null;
        email: string;
        image: string | null;
    } | null>;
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
