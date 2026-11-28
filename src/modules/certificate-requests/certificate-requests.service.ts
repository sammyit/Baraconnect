import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { CertificateRequestsRepository } from './certificate-requests.repository';
import { ResidentsRepository } from '../residents/residents.repository';
import { CreateCertificateRequestDto } from './dto/create-certificate-request.dto';
import { ReviewCertificateRequestDto } from './dto/review-certificate-request.dto';

@Injectable()
export class CertificateRequestsService {
  constructor(
    private readonly requestRepository: CertificateRequestsRepository,
    private readonly residentRepository: ResidentsRepository,
  ) {}

  async create(userId: number, dto: CreateCertificateRequestDto) {
    if (!dto.certificateType || !dto.purpose) {
      throw new BadRequestException('Certificate type and purpose are required.');
    }

    const resident = await this.residentRepository.findByUserId(userId);
    if (!resident) {
      throw new ForbiddenException(
        'Only registered residents can submit certificate requests.',
      );
    }

    const newRequest = this.requestRepository.createRequest({
      residentId: resident.residentId,
      certificateType: dto.certificateType,
      purpose: dto.purpose,
      requestStatus: 'Pending',
    });

    const saved = await this.requestRepository.saveRequest(newRequest);

    return {
      message: 'Certificate request submitted successfully.',
      data: {
        certificateRequestId: saved.certificateRequestId,
        residentId: saved.residentId,
        certificateType: saved.certificateType,
        purpose: saved.purpose,
        requestStatus: saved.requestStatus,
        dateRequested: saved.dateRequested,
      },
    };
  }

  async findAll() {
    const requests = await this.requestRepository.findAllRequests();

    return {
      message: 'Certificate requests retrieved successfully.',
      data: requests.map((r) => ({
        certificateRequestId: r.certificateRequestId,
        residentId: r.residentId,
        processedByUserId: r.processedByUserId,
        certificateType: r.certificateType,
        purpose: r.purpose,
        requestStatus: r.requestStatus,
        dateRequested: r.dateRequested,
        dateReviewed: r.dateReviewed,
      })),
    };
  }

  async findOne(id: number) {
    const request = await this.requestRepository.findById(id);

    if (!request) {
      throw new NotFoundException('Certificate request not found.');
    }

    return {
      message: 'Certificate request retrieved successfully.',
      data: request,
    };
  }

  async review(
    id: number,
    officialUserId: number,
    dto: ReviewCertificateRequestDto,
  ) {
    if (!['Approved', 'Rejected'].includes(dto.requestStatus)) {
      throw new BadRequestException('Request status must be Approved or Rejected.');
    }

    const request = await this.requestRepository.findById(id);

    if (!request) {
      throw new NotFoundException('Certificate request not found.');
    }

    request.requestStatus = dto.requestStatus;
    request.processedByUserId = officialUserId;
    request.dateReviewed = new Date();

    const updated = await this.requestRepository.saveRequest(request);

    return {
      message: 'Certificate request processed successfully.',
      data: {
        certificateRequestId: updated.certificateRequestId,
        residentId: updated.residentId,
        certificateType: updated.certificateType,
        purpose: updated.purpose,
        requestStatus: updated.requestStatus,
        dateReviewed: updated.dateReviewed,
      },
    };
  }

  async remove(id: number) {
    const request = await this.requestRepository.findById(id);
    if (!request) {
      throw new NotFoundException('Certificate request not found.');
    }

    await this.requestRepository.removeRequest(request);

    return {
      message: 'Certificate request deleted successfully.',
      data: { certificateRequestId: id },
    };
  }
}
