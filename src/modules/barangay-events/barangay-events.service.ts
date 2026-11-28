import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { BarangayEventsRepository } from './barangay-events.repository';
import { CreateBarangayEventDto } from './dto/create-barangay-event.dto';
import { UpdateBarangayEventDto } from './dto/update-barangay-event.dto';

@Injectable()
export class BarangayEventsService {
  constructor(private readonly eventRepository: BarangayEventsRepository) {}

  async create(userId: number, dto: CreateBarangayEventDto) {
    if (
      !dto.eventTitle ||
      !dto.eventDate ||
      !dto.eventTime ||
      !dto.location
    ) {
      throw new BadRequestException(
        'Event title, date, time, and location are required.',
      );
    }

    const event = this.eventRepository.createEvent({
      createdByUserId: userId,
      eventTitle: dto.eventTitle,
      description: dto.description,
      eventDate: dto.eventDate,
      eventTime: dto.eventTime,
      location: dto.location,
      eventStatus: dto.eventStatus || 'Published',
    });

    const saved = await this.eventRepository.saveEvent(event);

    return {
      message: 'Barangay event created successfully.',
      data: {
        eventId: saved.eventId,
        createdByUserId: saved.createdByUserId,
        eventTitle: saved.eventTitle,
        description: saved.description,
        eventDate: saved.eventDate,
        eventTime: saved.eventTime,
        location: saved.location,
        eventStatus: saved.eventStatus,
        createdAt: saved.createdAt,
      },
    };
  }

  async findAll() {
    const events = await this.eventRepository.findAllEvents();

    return {
      message: 'Barangay events retrieved successfully.',
      data: events.map((e) => ({
        eventId: e.eventId,
        createdByUserId: e.createdByUserId,
        eventTitle: e.eventTitle,
        description: e.description,
        eventDate: e.eventDate,
        eventTime: e.eventTime,
        location: e.location,
        eventStatus: e.eventStatus,
        createdAt: e.createdAt,
      })),
    };
  }

  async findOne(id: number) {
    const event = await this.eventRepository.findById(id);

    if (!event) {
      throw new NotFoundException(`Barangay event with ID ${id} not found.`);
    }

    return {
      message: 'Barangay event retrieved successfully.',
      data: event,
    };
  }

  async update(id: number, dto: UpdateBarangayEventDto) {
    const event = await this.eventRepository.findById(id);
    if (!event) {
      throw new NotFoundException(`Barangay event with ID ${id} not found.`);
    }

    Object.assign(event, dto);
    const updated = await this.eventRepository.saveEvent(event);

    return {
      message: 'Barangay event updated successfully.',
      data: updated,
    };
  }

  async remove(id: number) {
    const event = await this.eventRepository.findById(id);
    if (!event) {
      throw new NotFoundException(`Barangay event with ID ${id} not found.`);
    }

    await this.eventRepository.removeEvent(event);

    return {
      message: 'Barangay event deleted successfully.',
      data: { eventId: id },
    };
  }
}
