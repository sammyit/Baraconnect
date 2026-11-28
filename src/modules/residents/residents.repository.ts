import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Resident } from './entities/resident.entity';

@Injectable()
export class ResidentsRepository {
  constructor(
    @InjectRepository(Resident)
    private readonly repo: Repository<Resident>,
  ) {}

  async findAllResidents(): Promise<Resident[]> {
    return this.repo.find({
      relations: { userAccount: true },
    });
  }

  async findById(residentId: number): Promise<Resident | null> {
    return this.repo.findOne({
      where: { residentId },
      relations: { userAccount: true },
    });
  }

  async findByUserId(userId: number): Promise<Resident | null> {
    return this.repo.findOne({
      where: { userId },
    });
  }

  createResident(entityLike: Partial<Resident>): Resident {
    return this.repo.create(entityLike);
  }

  async saveResident(resident: Resident): Promise<Resident> {
    return this.repo.save(resident);
  }

  async removeResident(resident: Resident): Promise<Resident> {
    return this.repo.remove(resident);
  }
}
