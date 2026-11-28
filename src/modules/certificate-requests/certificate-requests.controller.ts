import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  Req,
  ParseIntPipe,
} from '@nestjs/common';
import { CertificateRequestsService } from './certificate-requests.service';
import { CreateCertificateRequestDto } from './dto/create-certificate-request.dto';
import { ReviewCertificateRequestDto } from './dto/review-certificate-request.dto';
import { AuthRolesGuard, Roles } from '../../common/guards/auth-roles.guard';

@Controller('certificate-requests')
@UseGuards(AuthRolesGuard)
export class CertificateRequestsController {
  constructor(
    private readonly certificateRequestsService: CertificateRequestsService,
  ) {}

  @Post()
  @Roles('Resident')
  async create(@Req() req: any, @Body() dto: CreateCertificateRequestDto) {
    const userId = req.user.userId;
    return this.certificateRequestsService.create(userId, dto);
  }

  @Get()
  @Roles('Admin', 'Barangay Official')
  async findAll() {
    return this.certificateRequestsService.findAll();
  }

  @Get(':id')
  @Roles('Admin', 'Barangay Official', 'Resident')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.certificateRequestsService.findOne(id);
  }

  @Patch(':id')
  @Roles('Barangay Official')
  async review(
    @Req() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReviewCertificateRequestDto,
  ) {
    const officialUserId = req.user.userId;
    return this.certificateRequestsService.review(id, officialUserId, dto);
  }

  @Delete(':id')
  @Roles('Admin', 'Barangay Official')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.certificateRequestsService.remove(id);
  }
}
