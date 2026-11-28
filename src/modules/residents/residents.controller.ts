import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { ResidentsService } from './residents.service';
import { CreateResidentDto } from './dto/create-resident.dto';
import { UpdateResidentDto } from './dto/update-resident.dto';
import { AuthRolesGuard, Roles } from '../../common/guards/auth-roles.guard';

@Controller('residents')
@UseGuards(AuthRolesGuard)
export class ResidentsController {
  constructor(private readonly residentsService: ResidentsService) {}

  @Get()
  @Roles('Admin', 'Barangay Official')
  async findAll() {
    return this.residentsService.findAll();
  }

  @Get(':id')
  @Roles('Admin', 'Barangay Official', 'Resident')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.residentsService.findOne(id);
  }

  @Post()
  @Roles('Barangay Official')
  async create(@Body() createResidentDto: CreateResidentDto) {
    return this.residentsService.create(createResidentDto);
  }

  @Put(':id')
  @Roles('Barangay Official')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateResidentDto: UpdateResidentDto,
  ) {
    return this.residentsService.update(id, updateResidentDto);
  }

  @Delete(':id')
  @Roles('Barangay Official')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.residentsService.remove(id);
  }
}
