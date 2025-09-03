// src/dto/user.dto.ts
import { IsNotEmpty, IsEmail, IsEnum, IsDateString, Length } from "class-validator";
import { UserRole, UserStatus } from "./user.enums";

export class RegisterUserDto {
  @IsNotEmpty()
  fullName!: string;

  @IsDateString()
  birthDate!: string;

  @IsEmail()
  email!: string;

  @IsNotEmpty()
  @Length(6, 100)
  password!: string;

  @IsEnum(UserRole)
  role!: UserRole;

  @IsEnum(UserStatus)
  status!: UserStatus;
}
