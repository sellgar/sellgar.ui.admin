import { ShopCarrierSettingEntity } from '../domain/shop-carrier-setting.entity.ts';
import { ShopCarrierSettingPageEntity } from '../domain/shop-carrier-setting-page.entity.ts';
import { PickupPointDetailsEntity } from '../domain/pickup-point-details.entity.ts';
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
export abstract class FulfillmentServiceInterface {
  abstract methods(): Promise<DeliveryMethodEntity[]>;
  abstract updateMethod(
    code: DeliveryMethodEntity['code'],
    input: UpdateDeliveryMethodInput,
  ): Promise<DeliveryMethodEntity>;
  abstract carriers(query?: FulfillmentQueryInput): Promise<CarrierPageEntity>;
  abstract carrier(uuid: string): Promise<CarrierEntity>;
  abstract createCarrier(input: CreateCarrierInput): Promise<CarrierEntity>;
  abstract updateCarrier(uuid: string, input: UpdateCarrierInput): Promise<CarrierEntity>;
  abstract carrierPickupPoints(
    carrierUuid: string,
    query?: FulfillmentQueryInput,
  ): Promise<CarrierPickupPointPageEntity>;
  abstract carrierPickupPoint(carrierUuid: string, uuid: string): Promise<CarrierPickupPointEntity>;
  abstract createCarrierPickupPoint(
    carrierUuid: string,
    input: CreateCarrierPickupPointInput,
  ): Promise<CarrierPickupPointEntity>;
  abstract updateCarrierPickupPoint(
    carrierUuid: string,
    uuid: string,
    input: UpdateCarrierPickupPointInput,
  ): Promise<CarrierPickupPointEntity>;
  abstract shopOptions(shopUuid: string): Promise<ShopDeliveryOptionEntity[]>;
  abstract setShopOption(
    shopUuid: string,
    code: DeliveryMethodEntity['code'],
    input: SetShopDeliveryOptionInput,
  ): Promise<ShopDeliveryOptionEntity>;
  abstract shopCarrierSettings(shopUuid: string, query?: FulfillmentQueryInput): Promise<ShopCarrierSettingPageEntity>;
  abstract shopCarrierSetting(shopUuid: string, carrierUuid: string): Promise<ShopCarrierSettingEntity>;
  abstract shopCarriers(shopUuid: string, query?: FulfillmentQueryInput): Promise<ShopCarrierPageEntity>;
  abstract setShopCarrier(
    shopUuid: string,
    carrierUuid: string,
    input: SetShopCarrierInput,
  ): Promise<ShopCarrierEntity>;
  abstract shopAddresses(shopUuid: string, query?: FulfillmentQueryInput): Promise<ShopPickupAddressPageEntity>;
  abstract pickupPoints(shopUuid: string, query?: FulfillmentQueryInput): Promise<PickupPointPageEntity>;
  abstract pickupPoint(shopUuid: string, uuid: string): Promise<PickupPointDetailsEntity>;
  abstract createPickupPoint(shopUuid: string, input: CreatePickupPointInput): Promise<PickupPointEntity>;
  abstract updatePickupPoint(shopUuid: string, uuid: string, input: UpdatePickupPointInput): Promise<PickupPointEntity>;
}
