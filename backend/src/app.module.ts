import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserController } from './user/user.controller';
import { UsersService } from './user/user.service';
import { PrismaService } from './prisma.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env' // Set manually but it looks for '.env' by default
    })
  ],
  controllers: [AppController, UserController],
  providers: [AppService, UsersService, PrismaService],
})
export class AppModule {}
