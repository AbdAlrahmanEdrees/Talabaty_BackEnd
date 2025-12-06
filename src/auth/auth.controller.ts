import { Body, Controller, HttpCode, HttpStatus, Post, Req, Res, UseGuards } from '@nestjs/common';
import { ApiBody, ApiHeader, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { Tokens } from './types';
import { SignupDto } from './dto/signup.dto';
import { SignInDto } from './dto/signin.dto';
import { AuthGuard } from '@nestjs/passport';
import { JwtPayload } from './types/jwtPayload.type';
import { jwtPayloadWithRt } from './types/jwtPayloadWithRt.type';
import { VerifingDto } from './dto/verification.dto';
import { AcceptLanguageHeader } from 'src/common/decorators/accept-language.decorator';
import { AtAuthorizationHeader } from 'src/common/decorators/at-authorization.decorator';
import { UserIdDto } from './dto/resend-verification-code.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';

// Create a typed Request interface for cleaner access to user data
interface LogoutRequest extends Request {
  user: JwtPayload;
}
interface RefreshRequest extends Request{
  user:jwtPayloadWithRt;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('local/signup')
  @HttpCode(HttpStatus.CREATED)
  @ApiBody({ type: SignupDto })
  @AcceptLanguageHeader()
  @ApiResponse({ status: 201, description: 'Signup succeeded / Created successfully' })
  @ApiResponse({ status: 400, description: 'Bad Request, doesn\'t match the Dto blue-print' })
  @ApiResponse({ status: 403, description: 'Signup failed' })
  signupLocal(@Body() dto: SignupDto): Promise<string> {
    return this.authService.signupLocal(dto);
  }

  @Post("local/signin")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: "Sign in using email or phone",
    description:
      "You must provide either **email** or **phone**. " +
      "If `email` is missing, `phone` is required, and vice versa."
  })
  @ApiBody({ type: SignInDto })
  @AcceptLanguageHeader()
  @ApiResponse({ status: 200, description: 'Signup succeeded' })
  @ApiResponse({ status: 400, description: 'Bad Request, doesn\'t match the Dto blue-print' })
  @ApiResponse({ status: 401, description: "Forbidden!, wrong email or password" })
  @ApiResponse({ status: 403, description: 'Signup failed' })
  @ApiResponse({status:403,description:"if user-is-banned || email-not-verified-yet"})
  signinLocal(@Body() dto: SignInDto): Promise<Tokens> {
    return this.authService.signinLocal(dto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post('logout')
  @ApiBody({})
  @AtAuthorizationHeader()
  @ApiResponse({ status: 200, description: 'Logged out successfully' })
  @ApiResponse({ status: 401, description: "Unauthorized (expired access_token)" })
  @HttpCode(HttpStatus.OK)
  logout(@Req() req: LogoutRequest):Promise<void> {
    // This code ONLY runs if the Access Token is valid and not expired.

    // The data returned by AtStrategy's validate() method is now in req.user
    const user = req.user;
    return this.authService.logout(user['sub']);
  }

  @UseGuards(AuthGuard('jwt-refresh'))
  @Post('/refresh')
  @ApiBody({})
  @ApiHeader({
    name: 'Authorization',
    example:'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIyNGI1ZDJjMy0zZGE1LTRkNmUtOWE0ZS1mMDg4Yzc1NDMzZjIiLCJlbWFpbCI6ImFiZG8uMTYyODg4OEBnbWFpbC5jb20iLCJpYXQiOjE3NjQyMzQ4MTYsImV4cCI6MTc2NDIzNTcxNn0.nqlK50B41j_YRo7rxLn1hI-H3rlL_Ra3I8WvtQ7_Ngo ',
    description: "Should be like this: 'Bearer refresh_token'",
    required: false
  })
  @AcceptLanguageHeader()
  @ApiResponse({ status: 200, description: 'AccessToken was refreshed successfully' })
  @ApiResponse({ status: 403, description: "User Should be Logged Out. not-exit || expired-RT || banned" })
  @HttpCode(HttpStatus.OK)
  refreshTokens(@Req() req:RefreshRequest):Promise<Tokens> {
    const user = req.user;
    return this.authService.refreshTokens(user.sub,user.refreshToken);
  }

  @Post('verify')
  @AcceptLanguageHeader()
  @HttpCode(HttpStatus.OK)
  @ApiBody({type:VerifingDto})
  @ApiResponse({status:403,description:"verification code wrong or expired"})
  verifyAccount(@Body() dto:VerifingDto):Promise<Tokens>{
    return this.authService.verifyAccount(dto);
  }

  @Post('resend-verification-code')
  @ApiBody({type:UserIdDto})
  resendVerificationCode(@Body() dto:UserIdDto){
    return this.authService.sendVerificationCode(dto.userId);
  }
  
  @Post('request-reset-password')
  @ApiBody({type:UserIdDto})
  @AcceptLanguageHeader()
  requestResetPassword(@Body() dto:UserIdDto){
    return this.authService.sendVerificationCode(dto.userId);
  }

  @Post('reset-password')
  @ApiBody({type:ResetPasswordDto})
  @AcceptLanguageHeader()
  resetPassword(@Body() dto:ResetPasswordDto){
    return this.authService.resetPassword(dto);
  }
}
