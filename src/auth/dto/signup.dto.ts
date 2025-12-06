import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, Length } from "class-validator";
import { i18nValidationMessage } from "nestjs-i18n";

export class SignupDto{
    @ApiProperty({description:"username, should be 3-30 characters"})
    @IsString()
    @Length(3,30,{message:i18nValidationMessage("common.errors.username_length")})
    name:string;

    @IsEmail()
    @ApiProperty({description:"any valid email address"})
    email:string;

    @IsString()
    @ApiProperty({description:"string",example:"+963 911111111, 0911111111"})
    phone:string;

    @ApiProperty({description:"6-30 charachters long password",example:"123456"})
    @IsString()
    @Length(6,30,{message:"password should be 6-30 characters long"})
    password:string;
}