import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CertificateRequest } from './entities/certificate-request.entity';

@Injectable()
export class CertificateRequestsRepository {
  constructor(
    @InjectRepository(CertificateRequest)
    private readonly repo: Repository<CertificateRequest>,
  ) {}

  async findAllRequests(): Promise<CertificateRequest[]> {
    return this.repo.find({
      relations: { resident: true, processedByUser: true },
    });
  }

  async findById(certificateRequestId: number): Promise<CertificateRequest | null> {
    return this.repo.findOne({
      where: { certificateRequestId },
      relations: { resident: true, processedByUser: true },
    });
  }

  createRequest(entityLike: Partial<CertificateRequest>): CertificateRequest {
    return this.repo.create(entityLike);
  }

  async saveRequest(request: CertificateRequest): Promise<CertificateRequest> {
    return this.repo.save(request);
  }

  async removeRequest(request: CertificateRequest): Promise<CertificateRequest> {
    return this.repo.remove(request);
  }
}
