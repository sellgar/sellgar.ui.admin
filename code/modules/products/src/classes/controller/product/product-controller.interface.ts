import type { ProductResultEntity } from '@library/domain';

export abstract class ProductControllerInterface {
  abstract readonly hasMore: boolean;

  abstract loader(): Promise<ProductResultEntity>;
  abstract create(): Promise<void>;
  abstract open(uuid: string): Promise<void>;
  abstract openVariant(productUuid: string, variantUuid: string): Promise<void>;
}
