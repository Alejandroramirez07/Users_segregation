import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { UsersService } from '../users/users.service';


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
constructor(private readonly usersService: UsersService) {
super({
jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
secretOrKey: process.env.JWT_SECRET || 'change_this_secret',
});
}


async validate(payload: any) {
// payload should contain { sub: userId, email, role }
const user = await this.usersService.findOneById(payload.sub);
// return user object that will be assigned to request.user
return { id: user.id, email: user.email, role: user.role };
}
}