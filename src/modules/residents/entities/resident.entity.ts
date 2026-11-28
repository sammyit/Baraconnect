import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { UserAccount } from '../../users/entities/user-account.entity';
import { InfoChangeRequest } from '../../info-change-requests/entities/info-change-request.entity';
import { CertificateRequest } from '../../certificate-requests/entities/certificate-request.entity';

@Entity('residents')
export class Resident {
  @PrimaryGeneratedColumn({ name: 'ResidentID' })
  residentId: number;

  @Column({ name: 'UserID', type: 'int', unique: true })
  userId: number;

  @OneToOne(() => UserAccount, (user) => user.resident, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'UserID' })
  userAccount: UserAccount;

  @Column({ name: 'FirstName', type: 'varchar', length: 50 })
  firstName: string;

  @Column({ name: 'MiddleName', type: 'varchar', length: 50, nullable: true })
  middleName: string;

  @Column({ name: 'LastName', type: 'varchar', length: 50 })
  lastName: string;

  @Column({ name: 'BirthDate', type: 'date' })
  birthDate: string;

  @Column({ name: 'Sex', type: 'varchar', length: 10 })
  sex: string;

  @Column({ name: 'Address', type: 'varchar', length: 255 })
  address: string;

  @Column({ name: 'ContactNumber', type: 'varchar', length: 20, nullable: true })
  contactNumber: string;

  @Column({ name: 'Email', type: 'varchar', length: 100, nullable: true })
  email: string;

  @Column({ name: 'DateRegistered', type: 'date' })
  dateRegistered: string;

  @OneToMany(() => InfoChangeRequest, (request) => request.resident, {
    cascade: true,
  })
  infoChangeRequests: InfoChangeRequest[];

  @OneToMany(() => CertificateRequest, (request) => request.resident, {
    cascade: true,
  })
  certificateRequests: CertificateRequest[];
}
