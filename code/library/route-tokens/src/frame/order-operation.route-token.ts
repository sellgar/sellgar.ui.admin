export class OrderOperationRoute {
  declare readonly uuid: string;
  declare readonly kind: 'adjust' | 'reduce' | 'cancel' | 'fulfill' | 'return' | 'restock' | 'refund';
}
