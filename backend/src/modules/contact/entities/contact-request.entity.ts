import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { ContactRequestStatus } from '../enums/contact-request-status.enum';

@Entity({ name: 'contact_requests' })
@Index('IDX_contact_requests_status_created', ['status', 'createdAt'])
@Index('IDX_contact_requests_email', ['email'])
export class ContactRequest {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id!: number;

  @Column({ name: 'full_name', type: 'varchar', length: 150 })
  fullName!: string;

  @Column({ name: 'company_name', type: 'varchar', length: 200, nullable: true })
  companyName!: string | null;

  @Column({ type: 'varchar', length: 50 })
  phone!: string;

  @Column({ type: 'varchar', length: 254 })
  email!: string;

  @Column({ name: 'service_type', type: 'varchar', length: 100 })
  serviceType!: string;

  @Column({ name: 'project_location', type: 'varchar', length: 255 })
  projectLocation!: string;

  @Column({ type: 'text' })
  message!: string;

  @Column({ type: 'enum', enum: ContactRequestStatus, default: ContactRequestStatus.New })
  status!: ContactRequestStatus;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;
}
