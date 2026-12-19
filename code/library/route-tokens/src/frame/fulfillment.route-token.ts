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
