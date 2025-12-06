import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as dotenv from 'dotenv';
import { JwtPayload } from '../types/jwtPayload.type';
import { jwtPayloadWithRt } from '../types/jwtPayloadWithRt.type';
dotenv.config();

@Injectable()
export class RtStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: process.env.RT_SECRET!,
            passReqToCallback: true,
        });
    }

    validate(req: Request, payload: JwtPayload):jwtPayloadWithRt {
        const authHeader = req.get('Authorization');
        const refreshToken = authHeader?.replace(/Bearer\s+/i, '').trim();
        
    if (!refreshToken) {
        throw UnauthorizedException;
    }
        return {
            ...payload,
            refreshToken
        };
    }
}