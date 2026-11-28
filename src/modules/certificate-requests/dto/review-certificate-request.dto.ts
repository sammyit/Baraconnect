import { IsString, IsNotEmpty, IsIn } from 'class-validator';

export class ReviewCertificateRequestDto {
  @IsString()
  @IsNotEmpty()
  @IsIn(['Approved', 'Rejected'])
  requestStatus: string;
}
