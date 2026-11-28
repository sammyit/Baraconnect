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
import { InfoChangeRequestsService } from './info-change-requests.service';
import { CreateInfoChangeRequestDto } from './dto/create-info-change-request.dto';
import { ReviewInfoChangeRequestDto } from './dto/review-info-change-request.dto';
import { AuthRolesGuard, Roles } from '../../common/guards/auth-roles.guard';

@Controller('info-change-requests')
@UseGuards(AuthRolesGuard)
export class InfoChangeRequestsController {
  constructor(
    private readonly infoChangeRequestsService: InfoChangeRequestsService,
  ) {}

  @Post()
  @Roles('Resident')
  async create(@Req() req: any, @Body() dto: CreateInfoChangeRequestDto) {
    const userId = req.user.userId;
    return this.infoChangeRequestsService.create(userId, dto);
  }

  @Get()
  @Roles('Admin', 'Barangay Official')
  async findAll() {
    return this.infoChangeRequestsService.findAll();
  }

  @Get(':id')
  @Roles('Admin', 'Barangay Official', 'Resident')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.infoChangeRequestsService.findOne(id);
  }

  @Patch(':id')
  @Roles('Barangay Official')
  async review(
    @Req() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReviewInfoChangeRequestDto,
  ) {
    const officialUserId = req.user.userId;
    return this.infoChangeRequestsService.review(id, officialUserId, dto);
  }

  @Delete(':id')
  @Roles('Admin', 'Barangay Official')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.infoChangeRequestsService.remove(id);
  }
}
