import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InfoChangeRequestsService } from './info-change-requests.service';
import { InfoChangeRequestsController } from './info-change-requests.controller';
import { InfoChangeRequest } from './entities/info-change-request.entity';
import { InfoChangeRequestsRepository } from './info-change-requests.repository';
import { ResidentsModule } from '../residents/residents.module';

@Module({
  imports: [TypeOrmModule.forFeature([InfoChangeRequest]), ResidentsModule],
  controllers: [InfoChangeRequestsController],
  providers: [InfoChangeRequestsService, InfoChangeRequestsRepository],
  exports: [InfoChangeRequestsService, InfoChangeRequestsRepository],
})
export class InfoChangeRequestsModule {}
