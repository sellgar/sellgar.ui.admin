export class DeliveryMethodModifyRoute {
  declare readonly code: string;
}

export class CarrierCreateRoute {}

export class CarrierModifyRoute {
  declare readonly uuid: string;
}

export class CarrierPickupPointCreateRoute {
  declare readonly carrierUuid: string;
}

export class CarrierPickupPointModifyRoute {
  declare readonly carrierUuid: string;
  declare readonly uuid: string;
}

export class ShopOptionModifyRoute {
  declare readonly shopUuid: string;
  declare readonly code: string;
}

export class ShopCarrierModifyRoute {
  declare readonly shopUuid: string;
  declare readonly carrierUuid: string;
}
export class ShopPickupPointCreateRoute {
  declare readonly shopUuid: string;
}
export class ShopPickupPointModifyRoute {
  declare readonly shopUuid: string;
  declare readonly uuid: string;
}
