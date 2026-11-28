import { PartialType } from '@nestjs/mapped-types';
import { CreateBarangayEventDto } from './create-barangay-event.dto';

export class UpdateBarangayEventDto extends PartialType(
  CreateBarangayEventDto,
) {}
