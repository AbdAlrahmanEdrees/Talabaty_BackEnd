import { Module } from "@nestjs/common";
import { ConfigModule,  } from "@nestjs/config";
import { EmailModule } from "./auth/email/email.module";
import { AuthModule } from "./auth/auth.module";
import { PrismaModule } from './common/prisma/prisma.module';
import { AcceptLanguageResolver,  I18nModule, QueryResolver } from "nestjs-i18n";
import * as path from 'path';
import { UsersModule } from './admin/users/users.module';
import { AdsModule } from './admin/ads/ads.module';



@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    I18nModule.forRoot({
      fallbackLanguage: 'ar',
      loaderOptions: {
        path: path.join(__dirname, '/i18n/'),
        watch: true,
      },
      resolvers: [
        { use: QueryResolver, options: ['lang'] },
        new AcceptLanguageResolver(),
      ],
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    EmailModule,
    AdsModule,
  ]
})
export class AppModule { }