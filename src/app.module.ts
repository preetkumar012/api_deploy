// src/app.module.ts
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [MongooseModule.forRoot(`${process.env.DATABASE_UR}`),AuthModule],
})
export class AppModule {}
