import { IsString, IsNotEmpty, IsIn, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @IsString()
  @IsNotEmpty()
  @IsIn(['Admin', 'Barangay Official', 'Resident'])
  role: string;
}
