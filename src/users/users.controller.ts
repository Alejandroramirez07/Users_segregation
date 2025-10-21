import { Controller, Get, Post, Body, Param, Patch, Delete, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from './roles.enum';


@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('users')
export class UsersController {
constructor(private readonly usersService: UsersService) {}


// Only profesor can create users (create/edit/delete). Students only read.
@Post()
@Roles(Role.PROFESOR)
create(@Body() createUserDto: CreateUserDto) {
return this.usersService.create(createUserDto);
}


@Get()
// both profesor and estudiante can read list
@Roles(Role.PROFESOR, Role.ESTUDIANTE)
findAll() {
return this.usersService.findAll();
}


@Get(':id')
@Roles(Role.PROFESOR, Role.ESTUDIANTE)
findOne(@Param('id') id: string) {
return this.usersService.findOneById(id);
}


@Patch(':id')
@Roles(Role.PROFESOR)
update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
return this.usersService.update(id, updateUserDto);
}


@Delete(':id')
@Roles(Role.PROFESOR)
remove(@Param('id') id: string) {
return this.usersService.remove(id);
}
}