import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

import { Query } from '@sellgar/app';

@Query()
export class OrderSearchQuery {
  @IsOptional() @IsString() @MaxLength(256) search?: string;
  @IsOptional()
  @IsIn(['draft', 'ready', 'processing', 'paid', 'cancelled', 'completed', 'partially_returned', 'returned', 'expired'])
  status?: string;
}
