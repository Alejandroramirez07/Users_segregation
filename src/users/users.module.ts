import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './user.entity';
import { RolesGuard } from '../auth/roles.guard';
import { APP_GUARD } from '@nestjs/core';


@Module({
imports: [TypeOrmModule.forFeature([User])],
providers: [
UsersService,
// Optionally register RolesGuard globally
{
provide: APP_GUARD,
useClass: RolesGuard,
},
],
controllers: [UsersController],
exports: [UsersService],
})
export class UsersModule {}