import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToOne,
  OneToMany,
} from 'typeorm';
import { Resident } from '../../residents/entities/resident.entity';
import { InfoChangeRequest } from '../../info-change-requests/entities/info-change-request.entity';
import { CertificateRequest } from '../../certificate-requests/entities/certificate-request.entity';
import { BarangayEvent } from '../../barangay-events/entities/barangay-event.entity';

@Entity('user_accounts')
export class UserAccount {
  @PrimaryGeneratedColumn({ name: 'UserID' })
  userId: number;

  @Column({ name: 'Username', type: 'varchar', length: 50, unique: true })
  username: string;

  @Column({ name: 'PasswordHash', type: 'varchar', length: 255 })
  passwordHash: string;

  @Column({ name: 'Role', type: 'varchar', length: 20 })
  role: string; // Admin, Barangay Official, Resident

  @Column({ name: 'AccountStatus', type: 'varchar', length: 20, default: 'Active' })
  accountStatus: string; // Active, Inactive

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;

  @OneToOne(() => Resident, (resident) => resident.userAccount, {
    cascade: true,
    nullable: true,
  })
  resident: Resident;

  @OneToMany(() => InfoChangeRequest, (request) => request.reviewedByUser, {
    nullable: true,
  })
  reviewedInfoChanges: InfoChangeRequest[];

  @OneToMany(() => CertificateRequest, (request) => request.processedByUser, {
    nullable: true,
  })
  processedCertificates: CertificateRequest[];

  @OneToMany(() => BarangayEvent, (event) => event.createdByUser, {
    nullable: true,
  })
  createdEvents: BarangayEvent[];
}
