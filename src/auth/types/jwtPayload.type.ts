
// Define the shape of the payload encoded in your Access Token
export type JwtPayload = {
    sub: string; // The user ID
    email: string;
};