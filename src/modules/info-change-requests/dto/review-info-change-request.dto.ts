import { IsString, IsNotEmpty, IsIn } from 'class-validator';

export class ReviewInfoChangeRequestDto {
  @IsString()
  @IsNotEmpty()
  @IsIn(['Approved', 'Rejected'])
  requestStatus: string;
}
