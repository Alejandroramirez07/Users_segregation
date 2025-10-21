import { Entity, PrimaryGeneratedColumn, Column, BeforeInsert } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Role } from './roles.enum';


@Entity({ name: 'users' })
export class User {
@PrimaryGeneratedColumn('uuid')
id: string;


@Column({ unique: true })
email: string;


@Column()
fullName: string;


@Column()
password: string;


@Column({ type: 'enum', enum: Role, default: Role.ESTUDIANTE })
role: Role;


@BeforeInsert()
async hashPassword() {
const salt = await bcrypt.genSalt(10);
this.password = await bcrypt.hash(this.password, salt);
}


async validatePassword(plain: string) {
return bcrypt.compare(plain, this.password);
}
}