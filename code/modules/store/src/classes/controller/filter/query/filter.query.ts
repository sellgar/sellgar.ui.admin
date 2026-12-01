import { Query } from '@sellgar/app';
import { Transform } from 'class-transformer';
import { IsIn, IsOptional, IsString } from 'class-validator';

@Query()
export class FilterQuery {
  @IsString()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  search: string;

  @IsOptional()
  @IsIn(['name', 'price', 'createdAt', 'updatedAt'])
  sortBy?: 'name' | 'price' | 'createdAt' | 'updatedAt';

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sortDirection?: 'asc' | 'desc';
}
