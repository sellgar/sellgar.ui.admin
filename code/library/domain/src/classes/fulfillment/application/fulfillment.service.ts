import { Inject, Injectable } from '@sellgar/app';

import { PickupPointDetailsEntity } from '../domain/pickup-point-details.entity.ts';
import { FulfillmentGatewayInterface } from '../data/gateway/fulfillment-gateway.interface.ts';
import { CarrierPageEntity } from '../domain/carrier-page.entity.ts';
import { CarrierPickupPointPageEntity } from '../domain/carrier-pickup-point-page.entity.ts';
import { CarrierPickupPointEntity } from '../domain/carrier-pickup-point.entity.ts';
import { CarrierEntity } from '../domain/carrier.entity.ts';
import { DeliveryMethodEntity } from '../domain/delivery-method.entity.ts';
import { PickupPointPageEntity } from '../domain/pickup-point-page.entity.ts';
import { PickupPointEntity } from '../domain/pickup-point.entity.ts';
import { ShopCarrierPageEntity } from '../domain/shop-carrier-page.entity.ts';
import { ShopCarrierEntity } from '../domain/shop-carrier.entity.ts';
import { ShopDeliveryOptionEntity } from '../domain/shop-delivery-option.entity.ts';
import { ShopPickupAddressPageEntity } from '../domain/shop-pickup-address-page.entity.ts';
import { FulfillmentServiceInterface } from './fulfillment-service.interface.ts';
import type { CreateCarrierPickupPointInput } from '../data/gateway/input/create-carrier-pickup-point.input.ts';
import type { CreateCarrierInput } from '../data/gateway/input/create-carrier.input.ts';
import type { CreatePickupPointInput } from '../data/gateway/input/create-pickup-point.input.ts';
import type { FulfillmentQueryInput } from '../data/gateway/input/fulfillment-query.input.ts';
import type { SetShopCarrierInput } from '../data/gateway/input/set-shop-carrier.input.ts';
import type { SetShopDeliveryOptionInput } from '../data/gateway/input/set-shop-delivery-option.input.ts';
import type { UpdateCarrierPickupPointInput } from '../data/gateway/input/update-carrier-pickup-point.input.ts';
import type { UpdateCarrierInput } from '../data/gateway/input/update-carrier.input.ts';
import type { UpdateDeliveryMethodInput } from '../data/gateway/input/update-delivery-method.input.ts';
import type { UpdatePickupPointInput } from '../data/gateway/input/update-pickup-point.input.ts';

@Injectable()
export class FulfillmentService implements FulfillmentServiceInterface {
  constructor(@Inject(FulfillmentGatewayInterface) private readonly gateway: FulfillmentGatewayInterface) {}

  methods(): Promise<DeliveryMethodEntity[]> {
    return this.gateway.methods();
  }

  updateMethod(code: DeliveryMethodEntity['code'], input: UpdateDeliveryMethodInput): Promise<DeliveryMethodEntity> {
    return this.gateway.updateMethod(code, input);
  }

  carriers(query?: FulfillmentQueryInput): Promise<CarrierPageEntity> {
    return this.gateway.carriers(query);
  }

  carrier(uuid: string): Promise<CarrierEntity> {
    return this.gateway.carrier(uuid);
  }

  createCarrier(input: CreateCarrierInput): Promise<CarrierEntity> {
    return this.gateway.createCarrier(input);
  }

  updateCarrier(uuid: string, input: UpdateCarrierInput): Promise<CarrierEntity> {
    return this.gateway.updateCarrier(uuid, input);
  }

  carrierPickupPoints(carrierUuid: string, query?: FulfillmentQueryInput): Promise<CarrierPickupPointPageEntity> {
    return this.gateway.carrierPickupPoints(carrierUuid, query);
  }

  carrierPickupPoint(carrierUuid: string, uuid: string): Promise<CarrierPickupPointEntity> {
    return this.gateway.carrierPickupPoint(carrierUuid, uuid);
  }

  createCarrierPickupPoint(
    carrierUuid: string,
    input: CreateCarrierPickupPointInput,
  ): Promise<CarrierPickupPointEntity> {
    return this.gateway.createCarrierPickupPoint(carrierUuid, input);
  }

  updateCarrierPickupPoint(
    carrierUuid: string,
    uuid: string,
    input: UpdateCarrierPickupPointInput,
  ): Promise<CarrierPickupPointEntity> {
    return this.gateway.updateCarrierPickupPoint(carrierUuid, uuid, input);
  }

  shopOptions(shopUuid: string): Promise<ShopDeliveryOptionEntity[]> {
    return this.gateway.shopOptions(shopUuid);
  }

  setShopOption(
    shopUuid: string,
    code: DeliveryMethodEntity['code'],
    input: SetShopDeliveryOptionInput,
  ): Promise<ShopDeliveryOptionEntity> {
    return this.gateway.setShopOption(shopUuid, code, input);
  }

  shopCarrierSettings(...args: Parameters<FulfillmentServiceInterface['shopCarrierSettings']>) {
    return this.gateway.shopCarrierSettings(...args);
  }

  shopCarrierSetting(...args: Parameters<FulfillmentServiceInterface['shopCarrierSetting']>) {
    return this.gateway.shopCarrierSetting(...args);
  }

  shopCarriers(shopUuid: string, query?: FulfillmentQueryInput): Promise<ShopCarrierPageEntity> {
    return this.gateway.shopCarriers(shopUuid, query);
  }

  setShopCarrier(shopUuid: string, carrierUuid: string, input: SetShopCarrierInput): Promise<ShopCarrierEntity> {
    return this.gateway.setShopCarrier(shopUuid, carrierUuid, input);
  }

  shopAddresses(shopUuid: string, query?: FulfillmentQueryInput): Promise<ShopPickupAddressPageEntity> {
    return this.gateway.shopAddresses(shopUuid, query);
  }

  pickupPoints(shopUuid: string, query?: FulfillmentQueryInput): Promise<PickupPointPageEntity> {
    return this.gateway.pickupPoints(shopUuid, query);
  }

  pickupPoint(shopUuid: string, uuid: string): Promise<PickupPointDetailsEntity> {
    return this.gateway.pickupPoint(shopUuid, uuid);
  }

  createPickupPoint(shopUuid: string, input: CreatePickupPointInput): Promise<PickupPointEntity> {
    return this.gateway.createPickupPoint(shopUuid, input);
  }

  updatePickupPoint(shopUuid: string, uuid: string, input: UpdatePickupPointInput): Promise<PickupPointEntity> {
    return this.gateway.updatePickupPoint(shopUuid, uuid, input);
  }
}
