import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
}


findAll() {
return this.usersRepo.find({ select: ['id', 'email', 'fullName', 'role'] });
}


async findOneById(id: string) {
const u = await this.usersRepo.findOne({ where: { id } });
if (!u) throw new NotFoundException('User not found');
return u;
}


async findByEmail(email: string) {
return this.usersRepo.findOne({ where: { email } });
}


async update(id: string, dto: UpdateUserDto) {
const user = await this.findOneById(id);
if (dto.password) user.password = dto.password; // BeforeInsert won't run on update; handle hashing manually if needed
Object.assign(user, dto);
return this.usersRepo.save(user);
}


async remove(id: string) {
const user = await this.findOneById(id);
return this.usersRepo.remove(user);
}


// Helper: seed two users Profesor and Estudiante
async seedDefaultUsers() {
const profesorEmail = 'profesor@example.com';
const estudianteEmail = 'estudiante@example.com';


const existingProf = await this.findByEmail(profesorEmail);
const existingEst = await this.findByEmail(estudianteEmail);


if (!existingProf) {
await this.create({ email: profesorEmail, fullName: 'Profesor', password: 'password123', role: Role.PROFESOR });
}
if (!existingEst) {
await this.create({ email: estudianteEmail, fullName: 'Estudiante', password: 'password123', role: Role.ESTUDIANTE });
}
}
}