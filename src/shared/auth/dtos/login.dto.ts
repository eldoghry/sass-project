import { IsEmail, IsPositive, IsStrongPassword } from 'class-validator';

export class LoginDto {
  @IsPositive()
  tenantId: number;

  @IsEmail()
  email: string;

  @IsStrongPassword()
  password: string;
}
