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
import { BarangayEventsService } from './barangay-events.service';
import { CreateBarangayEventDto } from './dto/create-barangay-event.dto';
import { UpdateBarangayEventDto } from './dto/update-barangay-event.dto';
import { AuthRolesGuard, Roles, Public } from '../../common/guards/auth-roles.guard';

@Controller('barangay-events')
@UseGuards(AuthRolesGuard)
export class BarangayEventsController {
  constructor(
    private readonly barangayEventsService: BarangayEventsService,
  ) {}

  @Public()
  @Get()
  async findAll() {
    return this.barangayEventsService.findAll();
  }

  @Public()
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.barangayEventsService.findOne(id);
  }

  @Post()
  @Roles('Barangay Official')
  async create(@Req() req: any, @Body() dto: CreateBarangayEventDto) {
    const userId = req.user.userId;
    return this.barangayEventsService.create(userId, dto);
  }

  @Patch(':id')
  @Roles('Barangay Official')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBarangayEventDto,
  ) {
    return this.barangayEventsService.update(id, dto);
  }

  @Delete(':id')
  @Roles('Barangay Official')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.barangayEventsService.remove(id);
  }
}
