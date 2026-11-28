import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { UsersRepository } from './users.repository';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async findAll() {
    const users = await this.usersRepository.findAllUsers();

    return {
      message: 'User accounts retrieved successfully.',
      data: users.map((u) => ({
        userId: u.userId,
        username: u.username,
        role: u.role,
        accountStatus: u.accountStatus,
        createdAt: u.createdAt,
      })),
    };
  }

  async findOne(id: number) {
    const user = await this.usersRepository.findById(id);

    if (!user) {
      throw new NotFoundException(`User account with ID ${id} not found.`);
    }

    return {
      message: 'User account retrieved successfully.',
      data: {
        userId: user.userId,
        username: user.username,
        role: user.role,
        accountStatus: user.accountStatus,
        createdAt: user.createdAt,
      },
    };
  }

  async updateStatus(id: number, accountStatus: string) {
    if (!['Active', 'Inactive'].includes(accountStatus)) {
      throw new BadRequestException("Account status must be 'Active' or 'Inactive'.");
    }

    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User account with ID ${id} not found.`);
    }

    user.accountStatus = accountStatus;
    const updated = await this.usersRepository.saveUser(user);

    return {
      message: 'User account status updated successfully.',
      data: {
        userId: updated.userId,
        username: updated.username,
        role: updated.role,
        accountStatus: updated.accountStatus,
      },
    };
  }

  async remove(id: number) {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User account with ID ${id} not found.`);
    }

    await this.usersRepository.removeUser(user);

    return {
      message: 'User account deleted successfully.',
      data: { userId: id },
    };
  }
}
