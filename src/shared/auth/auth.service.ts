import { ConfigService } from '@nestjs/config';
import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { TenantService } from '../tenants/tenant.service';
import { LoginDto } from './dtos/login.dto';
import * as bcrypt from 'bcrypt';
import { UserService } from '../user/user.service';
import { RegisterDto } from './dtos/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UserService,
    private readonly tenants: TenantService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.users.findByEmail(dto.tenantId, dto.email);
    if (!user) {
      throw new UnauthorizedException();
    }

    if (user.status !== 'ACTIVE') {
      throw new ForbiddenException('User inactive');
    }

    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) {
      throw new UnauthorizedException();
    }

    const payload = {
      sub: user.id,
      tenantId: user.tenantId,
    };

    return {
      accessToken: this.jwt.sign(payload, {
        secret: this.config.get<string>('JWT_SECRET'),
      }),
    };
  }

  async register(dto: RegisterDto) {
    const tenant = await this.tenants.getTenant(dto.tenantId);
    if (!tenant || tenant.status !== 'ACTIVE') {
      throw new ForbiddenException('Tenant inactive');
    }

    const hashed = await bcrypt.hash(dto.password, 10);

    const user = await this.users.createUser(dto.tenantId, {
      email: dto.email,
      password: hashed,
      status: 'ACTIVE',
    });

    return { id: user.id };
  }
}
