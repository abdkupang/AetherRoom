import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { RoomsModule } from './rooms/rooms.module';
import { FurnitureModule } from './furniture/furniture.module';
import { CollaborationModule } from './collaboration/collaboration.module';
import { AIModule } from './ai/ai.module';
import { PrismaModule } from './common/prisma.module';
import { WebsocketModule } from './websocket/websocket.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
    PrismaModule,
    AuthModule,
    UsersModule,
    RoomsModule,
    FurnitureModule,
    CollaborationModule,
    AIModule,
    WebsocketModule,
  ],
})
export class AppModule {}
