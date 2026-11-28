import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserAccount } from './entities/user-account.entity';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(UserAccount)
    private readonly repo: Repository<UserAccount>,
  ) {}

  async findAllUsers(): Promise<UserAccount[]> {
    return this.repo.find({
      select: {
        userId: true,
        username: true,
        role: true,
        accountStatus: true,
        createdAt: true,
      },
    });
  }

  async findById(userId: number): Promise<UserAccount | null> {
    return this.repo.findOne({
      where: { userId },
      select: {
        userId: true,
        username: true,
        role: true,
        accountStatus: true,
        createdAt: true,
        passwordHash: true,
      },
    });
  }

  async findByUsername(username: string): Promise<UserAccount | null> {
    return this.repo.findOne({
      where: { username },
    });
  }

  createUser(entityLike: Partial<UserAccount>): UserAccount {
    return this.repo.create(entityLike);
  }

  async saveUser(user: UserAccount): Promise<UserAccount> {
    return this.repo.save(user);
  }

  async removeUser(user: UserAccount): Promise<UserAccount> {
    return this.repo.remove(user);
  }
}
