import { Expose, Type } from 'class-transformer';
import { IsDateString, IsDefined, IsIn, IsOptional, ValidateIf, ValidateNested } from 'class-validator';

import { CartOwnerUserEntity } from './cart-owner-user.entity';

export class CartOwnerEntity {
  @Expose()
  @IsIn(['user', 'guest', 'unknown'])
  kind: 'user' | 'guest' | 'unknown';

  @Expose()
  @ValidateIf((object, value) => object.kind === 'user' || value !== null)
  @IsDefined()
  @ValidateNested()
  @Type(() => CartOwnerUserEntity)
  user: CartOwnerUserEntity | null;
  @Expose()
  @IsOptional()
  @IsDateString()
  expiresAt?: string | null;
}
