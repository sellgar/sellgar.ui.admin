import { Expose } from 'class-transformer';
import { IsUUID } from 'class-validator';

export class CommandDto {
  @Expose()
  @IsUUID()
  commandId: string;
}
