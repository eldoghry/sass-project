import { Injectable } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { CreateUserDto } from './dtos/create-user.dto';

@Injectable()
export class UserService {
  constructor(private readonly users: UserRepository) {}

  createUser(tenantId: number, dto: CreateUserDto) {
    return this.users.createOne(tenantId, dto);
  }

  getUsers(tenantId: number) {
    return this.users.findAll(tenantId);
  }

  findByEmail(tenantId: number, email: string) {
    return this.users.findByEmail(tenantId, email);
  }
}
