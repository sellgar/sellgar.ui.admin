import type { OrderDetailEntity, ManageOrderInput } from '@library/domain';

import type { OrderOperationLineEntity } from './order-operation-line.entity.ts';

export interface OrderOperationDataEntity {
  order: OrderDetailEntity;
  kind: ManageOrderInput['kind'];
  lines: OrderOperationLineEntity[];
  unavailableReason: string | null;
}
