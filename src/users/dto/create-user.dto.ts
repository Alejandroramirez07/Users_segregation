import { IsEmail, IsNotEmpty, MinLength, IsEnum, IsOptional } from 'class-validator';
import { Role } from '../roles.enum';


export class CreateUserDto {
@IsEmail()
email: string;


@IsNotEmpty()
fullName: string;


@IsNotEmpty()
@MinLength(6)
password: string;


@IsOptional()
@IsEnum(Role)
role?: Role;
}