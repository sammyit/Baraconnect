import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { InfoChangeRequestsRepository } from './info-change-requests.repository';
import { ResidentsRepository } from '../residents/residents.repository';
import { InfoChangeRequest } from './entities/info-change-request.entity';
import { CreateInfoChangeRequestDto } from './dto/create-info-change-request.dto';
import { ReviewInfoChangeRequestDto } from './dto/review-info-change-request.dto';

@Injectable()
export class InfoChangeRequestsService {
  constructor(
    private readonly requestRepository: InfoChangeRequestsRepository,
    private readonly residentRepository: ResidentsRepository,
  ) {}

  async create(userId: number, dto: CreateInfoChangeRequestDto) {
    if (!dto.fieldToChange || !dto.requestedValue) {
      throw new BadRequestException(
        'Field to change and requested value are required.',
      );
    }

    const resident = await this.residentRepository.findByUserId(userId);
    if (!resident) {
      throw new ForbiddenException(
        'Only registered residents can submit information change requests.',
      );
    }

    // Check duplicate pending request for same field
    const existingPending = await this.requestRepository.findPendingByResidentAndField(
      resident.residentId,
      dto.fieldToChange,
    );

    if (existingPending) {
      throw new ConflictException(
        'A pending request for the same information already exists.',
      );
    }

    const newRequest = this.requestRepository.createRequest({
      residentId: resident.residentId,
      fieldToChange: dto.fieldToChange,
      currentValue: dto.currentValue,
      requestedValue: dto.requestedValue,
      requestReason: dto.requestReason,
      requestStatus: 'Pending',
    });

    const saved = await this.requestRepository.saveRequest(newRequest);

    return {
      message: 'Information change request submitted successfully.',
      data: {
        changeRequestId: saved.changeRequestId,
        residentId: saved.residentId,
        fieldToChange: saved.fieldToChange,
        currentValue: saved.currentValue,
        requestedValue: saved.requestedValue,
        requestReason: saved.requestReason,
        requestStatus: saved.requestStatus,
        submittedAt: saved.submittedAt,
      },
    };
  }

  async findAll() {
    const requests = await this.requestRepository.findAllRequests();

    return {
      message: 'Information change requests retrieved successfully.',
      data: requests.map((r) => ({
        changeRequestId: r.changeRequestId,
        residentId: r.residentId,
        reviewedByUserId: r.reviewedByUserId,
        fieldToChange: r.fieldToChange,
        currentValue: r.currentValue,
        requestedValue: r.requestedValue,
        requestReason: r.requestReason,
        requestStatus: r.requestStatus,
        submittedAt: r.submittedAt,
        reviewedAt: r.reviewedAt,
      })),
    };
  }

  async findOne(id: number) {
    const request = await this.requestRepository.findById(id);

    if (!request) {
      throw new NotFoundException('Change request not found.');
    }

    return {
      message: 'Information change request retrieved successfully.',
      data: request,
    };
  }

  async review(id: number, officialUserId: number, dto: ReviewInfoChangeRequestDto) {
    if (!['Approved', 'Rejected'].includes(dto.requestStatus)) {
      throw new BadRequestException('Request status must be Approved or Rejected.');
    }

    const request = await this.requestRepository.findById(id);

    if (!request) {
      throw new NotFoundException('Change request not found.');
    }

    if (request.requestStatus !== 'Pending') {
      throw new ConflictException(
        'This information change request has already been processed.',
      );
    }

    request.requestStatus = dto.requestStatus;
    request.reviewedByUserId = officialUserId;
    request.reviewedAt = new Date();

    const updated = await this.requestRepository.saveRequest(request);

    // If approved, update resident record
    if (dto.requestStatus === 'Approved') {
      const resident = await this.residentRepository.findById(request.residentId);
      if (resident) {
        const fieldMap: Record<string, keyof import('../residents/entities/resident.entity').Resident> = {
          Address: 'address',
          ContactNumber: 'contactNumber',
          Email: 'email',
          FirstName: 'firstName',
          MiddleName: 'middleName',
          LastName: 'lastName',
        };

        const dbField = fieldMap[request.fieldToChange];
        if (dbField) {
          (resident as any)[dbField] = request.requestedValue;
          await this.residentRepository.saveResident(resident);
        }
      }
    }

    return {
      message: 'Information change request reviewed successfully.',
      data: {
        changeRequestId: updated.changeRequestId,
        residentId: updated.residentId,
        fieldToChange: updated.fieldToChange,
        currentValue: updated.currentValue,
        requestedValue: updated.requestedValue,
        requestStatus: updated.requestStatus,
        reviewedAt: updated.reviewedAt,
      },
    };
  }

  async remove(id: number) {
    const request = await this.requestRepository.findById(id);
    if (!request) {
      throw new NotFoundException('Change request not found.');
    }

    await this.requestRepository.removeRequest(request);

    return {
      message: 'Information change request deleted successfully.',
      data: { changeRequestId: id },
    };
  }
}
