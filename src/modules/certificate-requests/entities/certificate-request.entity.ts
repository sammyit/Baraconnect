import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Resident } from '../../residents/entities/resident.entity';
import { UserAccount } from '../../users/entities/user-account.entity';

@Entity('certificate_requests')
export class CertificateRequest {
  @PrimaryGeneratedColumn({ name: 'CertificateRequestID' })
  certificateRequestId: number;

  @Column({ name: 'ResidentID', type: 'int' })
  residentId: number;

  @ManyToOne(() => Resident, (resident) => resident.certificateRequests, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'ResidentID' })
  resident: Resident;

  @Column({ name: 'ProcessedByUserID', type: 'int', nullable: true })
  processedByUserId: number;

  @ManyToOne(() => UserAccount, (user) => user.processedCertificates, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'ProcessedByUserID' })
  processedByUser: UserAccount;

  @Column({ name: 'CertificateType', type: 'varchar', length: 100 })
  certificateType: string;

  @Column({ name: 'Purpose', type: 'varchar', length: 255 })
  purpose: string;

  @Column({
    name: 'RequestStatus',
    type: 'varchar',
    length: 20,
    default: 'Pending',
  })
  requestStatus: string; // Pending, Approved, Rejected

  @CreateDateColumn({ name: 'DateRequested' })
  dateRequested: Date;

  @Column({ name: 'DateReviewed', type: 'datetime', nullable: true })
  dateReviewed: Date;
}
