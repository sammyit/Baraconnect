import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BarangayEventsService } from './barangay-events.service';
import { BarangayEventsController } from './barangay-events.controller';
import { BarangayEvent } from './entities/barangay-event.entity';
import { BarangayEventsRepository } from './barangay-events.repository';

@Module({
  imports: [TypeOrmModule.forFeature([BarangayEvent])],
  controllers: [BarangayEventsController],
  providers: [BarangayEventsService, BarangayEventsRepository],
  exports: [BarangayEventsService, BarangayEventsRepository],
})
export class BarangayEventsModule {}
