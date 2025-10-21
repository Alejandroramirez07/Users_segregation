import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { UsersService } from '../users/users.service';


@Injectable()
export class SeedService implements OnApplicationBootstrap {
constructor(private readonly usersService: UsersService) {}


async onApplicationBootstrap() {
await this.usersService.seedDefaultUsers();
}
}