import { applyDecorators } from "@nestjs/common";
import { ApiHeader } from "@nestjs/swagger";


export function AcceptLanguageHeader(){
    return applyDecorators(
        ApiHeader({
            name:'Accept-Language',
            description:"Use 'en' for English, default is 'ar'.",
            required:false
        })
    )
}