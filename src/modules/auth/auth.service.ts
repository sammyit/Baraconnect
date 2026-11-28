import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersRepository } from '../users/users.repository';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existing = await this.usersRepository.findByUsername(registerDto.username);
    if (existing) {
      throw new ConflictException('Username is already taken.');
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(registerDto.password, saltRounds);

    const newUser = this.usersRepository.createUser({
      username: registerDto.username,
      passwordHash,
      role: registerDto.role,
      accountStatus: 'Active',
    });

    const savedUser = await this.usersRepository.saveUser(newUser);

    return {
      message: 'User account registered successfully.',
      data: {
        userId: savedUser.userId,
        username: savedUser.username,
        role: savedUser.role,
        accountStatus: savedUser.accountStatus,
        createdAt: savedUser.createdAt,
      },
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersRepository.findByUsername(loginDto.username);

    if (!user) {
      throw new UnauthorizedException('Invalid username or password.');
    }

    if (user.accountStatus !== 'Active') {
      throw new UnauthorizedException('User account is inactive.');
    }

    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid username or password.');
    }

    const payload = {
      sub: user.userId,
      username: user.username,
      role: user.role,
      iss: 'BARAConnect',
      aud: 'BARAConnect-API',
    };

    const accessToken = this.jwtService.sign(payload);

    return {
      message: 'Login successful.',
      data: {
        accessToken,
        tokenType: 'Bearer',
        expiresIn: 900, // 15 minutes as per Lab 6 spec
      },
    };
  }

  async getProfile(userId: number) {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      throw new UnauthorizedException('User not found.');
    }

    return {
      message: 'User information retrieved successfully.',
      data: {
        userId: user.userId,
        username: user.username,
        role: user.role,
        accountStatus: user.accountStatus,
      },
    };
  }
}
