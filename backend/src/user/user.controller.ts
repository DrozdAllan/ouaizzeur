import { Controller, Get, Query } from '@nestjs/common';
import { UsersService } from './user.service';
import {User as UserModel} from '../generated/prisma/client'

@Controller('user')
export class UserController {
    constructor(
        private readonly userService: UsersService
    ) {}

    @Get()
    async findAll(
        @Query() params: any
    ): Promise<UserModel[]> {
        return this.userService.users(params)
    }
}
