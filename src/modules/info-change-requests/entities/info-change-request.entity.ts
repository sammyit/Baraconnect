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

@Entity('info_change_requests')
export class InfoChangeRequest {
  @PrimaryGeneratedColumn({ name: 'ChangeRequestID' })
  changeRequestId: number;

  @Column({ name: 'ResidentID', type: 'int' })
  residentId: number;

  @ManyToOne(() => Resident, (resident) => resident.infoChangeRequests, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'ResidentID' })
  resident: Resident;

  @Column({ name: 'ReviewedByUserID', type: 'int', nullable: true })
  reviewedByUserId: number;

  @ManyToOne(() => UserAccount, (user) => user.reviewedInfoChanges, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'ReviewedByUserID' })
  reviewedByUser: UserAccount;

  @Column({ name: 'FieldToChange', type: 'varchar', length: 50 })
  fieldToChange: string;

  @Column({ name: 'CurrentValue', type: 'varchar', length: 255, nullable: true })
  currentValue: string;

  @Column({ name: 'RequestedValue', type: 'varchar', length: 255 })
  requestedValue: string;

  @Column({ name: 'RequestReason', type: 'text', nullable: true })
  requestReason: string;

  @Column({
    name: 'RequestStatus',
    type: 'varchar',
    length: 20,
    default: 'Pending',
  })
  requestStatus: string; // Pending, Approved, Rejected

  @CreateDateColumn({ name: 'SubmittedAt' })
  submittedAt: Date;

  @Column({ name: 'ReviewedAt', type: 'datetime', nullable: true })
  reviewedAt: Date;
}
