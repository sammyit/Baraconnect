import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { UserAccount } from '../../users/entities/user-account.entity';

@Entity('barangay_events')
export class BarangayEvent {
  @PrimaryGeneratedColumn({ name: 'EventID' })
  eventId: number;

  @Column({ name: 'CreatedByUserID', type: 'int' })
  createdByUserId: number;

  @ManyToOne(() => UserAccount, (user) => user.createdEvents, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'CreatedByUserID' })
  createdByUser: UserAccount;

  @Column({ name: 'EventTitle', type: 'varchar', length: 150 })
  eventTitle: string;

  @Column({ name: 'Description', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'EventDate', type: 'date' })
  eventDate: string;

  @Column({ name: 'EventTime', type: 'time' })
  eventTime: string;

  @Column({ name: 'Location', type: 'varchar', length: 150 })
  location: string;

  @Column({
    name: 'EventStatus',
    type: 'varchar',
    length: 20,
    default: 'Published',
  })
  eventStatus: string; // Published, Cancelled, Completed

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;
}
