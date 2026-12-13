export interface GoogleUserProfile {
    googleId: string;
    email: string;
    name: string | null;
    image: string | null;
}
export interface JwtPayload {
    sub: string;
    email: string;
}
