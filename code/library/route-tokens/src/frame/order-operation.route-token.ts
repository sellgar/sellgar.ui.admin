export class OrderOperationRoute {
  declare readonly uuid: string;
  declare readonly kind: 'reduce' | 'cancel' | 'fulfill' | 'return' | 'restock' | 'refund';
}
