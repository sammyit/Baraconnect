import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { ResidentsRepository } from './residents.repository';
import { UsersRepository } from '../users/users.repository';
import { CreateResidentDto } from './dto/create-resident.dto';
import { UpdateResidentDto } from './dto/update-resident.dto';

@Injectable()
export class ResidentsService {
  constructor(
    private readonly residentsRepository: ResidentsRepository,
    private readonly usersRepository: UsersRepository,
  ) {}

  async create(createResidentDto: CreateResidentDto) {
    if (!createResidentDto.firstName || !createResidentDto.lastName) {
      throw new BadRequestException('First name and last name are required.');
    }

    const user = await this.usersRepository.findById(createResidentDto.userId);
    if (!user) {
      throw new NotFoundException(`User account with ID ${createResidentDto.userId} not found.`);
    }

    const existingResident = await this.residentsRepository.findByUserId(createResidentDto.userId);
    if (existingResident) {
      throw new ConflictException(
        'The user account is already linked to a resident profile.',
      );
    }

    const currentDate = new Date().toISOString().split('T')[0];

    const resident = this.residentsRepository.createResident({
      ...createResidentDto,
      dateRegistered: currentDate,
    });

    const saved = await this.residentsRepository.saveResident(resident);

    return {
      message: 'Resident registered successfully.',
      data: {
        residentId: saved.residentId,
        userId: saved.userId,
        firstName: saved.firstName,
        middleName: saved.middleName,
        lastName: saved.lastName,
        birthDate: saved.birthDate,
        sex: saved.sex,
        address: saved.address,
        contactNumber: saved.contactNumber,
        email: saved.email,
        dateRegistered: saved.dateRegistered,
      },
    };
  }

  async findAll() {
    const residents = await this.residentsRepository.findAllResidents();

    return {
      message: 'Residents retrieved successfully.',
      data: residents.map((r) => ({
        residentId: r.residentId,
        userId: r.userId,
        firstName: r.firstName,
        middleName: r.middleName,
        lastName: r.lastName,
        birthDate: r.birthDate,
        sex: r.sex,
        address: r.address,
        contactNumber: r.contactNumber,
        email: r.email,
        dateRegistered: r.dateRegistered,
      })),
    };
  }

  async findOne(id: number) {
    const resident = await this.residentsRepository.findById(id);

    if (!resident) {
      throw new NotFoundException(`Resident profile with ID ${id} not found.`);
    }

    return {
      message: 'Resident retrieved successfully.',
      data: resident,
    };
  }

  async update(id: number, updateResidentDto: UpdateResidentDto) {
    const resident = await this.residentsRepository.findById(id);
    if (!resident) {
      throw new NotFoundException(`Resident profile with ID ${id} not found.`);
    }

    Object.assign(resident, updateResidentDto);
    const updated = await this.residentsRepository.saveResident(resident);

    return {
      message: 'Resident updated successfully.',
      data: updated,
    };
  }

  async remove(id: number) {
    const resident = await this.residentsRepository.findById(id);
    if (!resident) {
      throw new NotFoundException(`Resident profile with ID ${id} not found.`);
    }

    await this.residentsRepository.removeResident(resident);

    return {
      message: 'Resident deleted successfully.',
      data: { residentId: id },
    };
  }
}
