export class DeliveryMethodCreateRoute {}
export class DeliveryMethodModifyRoute {
  declare readonly code: string;
}
export class PickupPointCreateRoute {}
export class PickupPointModifyRoute {
  declare readonly uuid: string;
}
export class ShopReceivingRoute {
  declare readonly shopUuid: string;
}
