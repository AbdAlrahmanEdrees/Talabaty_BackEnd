import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from '../types/jwtPayload.type';
// Import the environment variables setup if needed, but typically done globally


@Injectable()
// 1. Inherit from PassportStrategy(Strategy, NAME)
// The NAME ('jwt') is used later in the AuthGuard('jwt')
export class AtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor() {
        super({
            // 2. Tell the strategy where to find the token (Bearer token in the Authorization header)
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            // 3. Set to false: Passport must check if the token's expiration date (exp) is valid
            ignoreExpiration: false, // false is the default
            // 4. Provide the secret key used to SIGN the Access Token
            secretOrKey: process.env.AT_SECRET!, // Ensure this matches the secret in auth.service.ts
        });
    }

    // 5. Validation Method: This runs after the token is successfully decoded and verified.
    validate(payload: JwtPayload): JwtPayload {
        // The decoded payload (sub and email) is returned.
        // NestJS attaches this returned object to the `req.user` property.
        return payload;
    }
}




// import { Injectable } from '@nestjs/common';
// import {PassportStrategy} from '@nestjs/passport'
// import { ExtractJwt, Strategy } from 'passport-jwt'
// import * as dotenv from 'dotenv';
// dotenv.config();

// type JwtPayload={
//     sub:string,
//     email:string
// }
// @Injectable()
// export class AtStrategy extends PassportStrategy(Strategy,'jwt'){
// constructor(){super({
//     jwtFromRequest:ExtractJwt.fromAuthHeaderAsBearerToken(),
//     ignoreExpiration:false,
//     secretOrKey:process.env.AT_SECRET!,
// });}

// async validate(payload: JwtPayload) {
//     return payload;
// }
// }