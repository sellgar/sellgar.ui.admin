import { Expose, Type } from 'class-transformer';
import {
  Equals,
  IsDateString,
  IsDefined,
  IsEmail,
  IsIn,
  IsOptional,
  IsPhoneNumber,
  IsString,
  IsUUID,
  Matches,
  ValidateIf,
  ValidateNested,
} from 'class-validator';

import { OrderManagementEntity } from './order-management.entity.ts';
import { OrderOwnerEntity } from './order-owner.entity.ts';
import { OrderSnapshotEntity } from './order-snapshot.entity.ts';

export class OrderEntity {
  @Expose()
  @IsString()
  @IsUUID()
  uuid: string;

  @Expose()
  @IsString()
  @Matches(/^[0123456789ABCDEFGHJKMNPQRSTVWXYZ]{4}-[0123456789ABCDEFGHJKMNPQRSTVWXYZ]{4}$/)
  externalUuid: string;

  @Expose()
  @IsOptional()
  @ValidateNested()
  @Type(() => OrderOwnerEntity)
  owner?: OrderOwnerEntity | null;

  @Expose()
  @IsString()
  @Matches(/^[1-9]\d*$/)
  version: string;
  @Expose()
  @IsString()
  @IsIn([
    'draft',
    'confirming',
    'rejecting',
    'rejected',
    'ready',
    'processing',
    'paid',
    'expiring',
    'expired',
    'cancelled',
    'completed',
    'partially_returned',
    'returned',
  ])
  status:
    | 'draft'
    | 'confirming'
    | 'rejecting'
    | 'rejected'
    | 'ready'
    | 'processing'
    | 'paid'
    | 'expiring'
    | 'expired'
    | 'cancelled'
    | 'completed'
    | 'partially_returned'
    | 'returned';
  @Expose()
  @Equals(1)
  snapshotVersion: number;
  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => OrderSnapshotEntity)
  snapshot: OrderSnapshotEntity;
  @Expose()
  @IsDefined()
  @ValidateNested()
  @Type(() => OrderManagementEntity)
  management: OrderManagementEntity;
  @Expose()
  @ValidateIf((_object, value) => value !== null)
  @IsString()
  @IsEmail()
  email: string | null;
  @Expose()
  @ValidateIf((_object, value) => value !== null)
  @IsString()
  @IsPhoneNumber()
  phone: string | null;
  @Expose()
  @ValidateIf((_object, value) => value !== null)
  @IsString()
  @IsUUID()
  paymentUuid: string | null;
  @Expose()
  @ValidateIf((_object, value) => value !== null)
  @IsString()
  paymentProvider: string | null;
  @Expose()
  @ValidateIf((_object, value) => value !== null)
  @IsDateString()
  paymentDueAt: string | null;
  @Expose()
  @ValidateIf((_object, value) => value !== null)
  @IsString()
  failureCode: string | null;
  @Expose()
  @IsDateString()
  createdAt: string;
  @Expose()
  @IsDateString()
  updatedAt: string;
}
