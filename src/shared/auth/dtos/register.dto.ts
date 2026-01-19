import { IsEmail, IsPositive, IsStrongPassword } from 'class-validator';
export class RegisterDto {
  @IsPositive()
  tenantId: number;

  @IsEmail()
  email: string;

  @IsStrongPassword()
  password: string;
}
