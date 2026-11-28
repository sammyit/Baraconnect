import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BarangayEvent } from './entities/barangay-event.entity';

@Injectable()
export class BarangayEventsRepository {
  constructor(
    @InjectRepository(BarangayEvent)
    private readonly repo: Repository<BarangayEvent>,
  ) {}

  async findAllEvents(): Promise<BarangayEvent[]> {
    return this.repo.find({
      relations: { createdByUser: true },
    });
  }

  async findById(eventId: number): Promise<BarangayEvent | null> {
    return this.repo.findOne({
      where: { eventId },
      relations: { createdByUser: true },
    });
  }

  createEvent(entityLike: Partial<BarangayEvent>): BarangayEvent {
    return this.repo.create(entityLike);
  }

  async saveEvent(event: BarangayEvent): Promise<BarangayEvent> {
    return this.repo.save(event);
  }

  async removeEvent(event: BarangayEvent): Promise<BarangayEvent> {
    return this.repo.remove(event);
  }
}
