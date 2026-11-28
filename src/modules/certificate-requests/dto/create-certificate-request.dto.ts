import { IsString, IsNotEmpty } from 'class-validator';

export class CreateCertificateRequestDto {
  @IsString()
  @IsNotEmpty()
  certificateType: string;

  @IsString()
  @IsNotEmpty()
  purpose: string;
}
