import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CertificateRequestsService } from './certificate-requests.service';
import { CertificateRequestsController } from './certificate-requests.controller';
import { CertificateRequest } from './entities/certificate-request.entity';
import { CertificateRequestsRepository } from './certificate-requests.repository';
import { ResidentsModule } from '../residents/residents.module';

@Module({
  imports: [TypeOrmModule.forFeature([CertificateRequest]), ResidentsModule],
  controllers: [CertificateRequestsController],
  providers: [CertificateRequestsService, CertificateRequestsRepository],
  exports: [CertificateRequestsService, CertificateRequestsRepository],
})
export class CertificateRequestsModule {}
