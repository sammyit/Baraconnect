import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InfoChangeRequest } from './entities/info-change-request.entity';

@Injectable()
export class InfoChangeRequestsRepository {
  constructor(
    @InjectRepository(InfoChangeRequest)
    private readonly repo: Repository<InfoChangeRequest>,
  ) {}

  async findAllRequests(): Promise<InfoChangeRequest[]> {
    return this.repo.find({
      relations: { resident: true, reviewedByUser: true },
    });
  }

  async findById(changeRequestId: number): Promise<InfoChangeRequest | null> {
    return this.repo.findOne({
      where: { changeRequestId },
      relations: { resident: true, reviewedByUser: true },
    });
  }

  async findPendingByResidentAndField(residentId: number, fieldToChange: string): Promise<InfoChangeRequest | null> {
    return this.repo.findOne({
      where: {
        residentId,
        fieldToChange,
        requestStatus: 'Pending',
      },
    });
  }

  createRequest(entityLike: Partial<InfoChangeRequest>): InfoChangeRequest {
    return this.repo.create(entityLike);
  }

  async saveRequest(request: InfoChangeRequest): Promise<InfoChangeRequest> {
    return this.repo.save(request);
  }

  async removeRequest(request: InfoChangeRequest): Promise<InfoChangeRequest> {
    return this.repo.remove(request);
  }
}
