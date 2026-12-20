import type { ShopListData } from './data/shop-list.data.ts';

export abstract class ShopControllerInterface {
  abstract readonly hasMore: boolean;

  abstract loader(): Promise<ShopListData>;
}
