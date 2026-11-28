import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateInfoChangeRequestDto {
  @IsString()
  @IsNotEmpty()
  fieldToChange: string;

  @IsString()
  @IsOptional()
  currentValue?: string;

  @IsString()
  @IsNotEmpty()
  requestedValue: string;

  @IsString()
  @IsOptional()
  requestReason?: string;
}
