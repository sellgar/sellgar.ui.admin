import { ShopSettingsResultEntity } from '../domain/shop-settings-result.entity.ts';
import type { SaveShopSettingsInput } from '../data/gateway/input/save-shop-settings.input.ts';
import { ShopReceivingSummaryEntity } from '../domain/shop-receiving-summary.entity.ts';
import { DeliveryMethodEntity } from '../domain/delivery-method.entity.ts';
import { DeliveryMethodPageEntity } from '../domain/delivery-method-page.entity.ts';
import { PickupPointEntity } from '../domain/pickup-point.entity.ts';
import { PickupPointPageEntity } from '../domain/pickup-point-page.entity.ts';
import { ShopDeliveryOptionEntity } from '../domain/shop-delivery-option.entity.ts';
import { ShopMethodSettingEntity } from '../domain/shop-method-setting.entity.ts';
import { ShopMethodSettingPageEntity } from '../domain/shop-method-setting-page.entity.ts';
import { ShopPickupPointEntity } from '../domain/shop-pickup-point.entity.ts';
import { ShopPickupPointSettingEntity } from '../domain/shop-pickup-point-setting.entity.ts';
import { ShopPickupPointSettingPageEntity } from '../domain/shop-pickup-point-setting-page.entity.ts';
import type { CreateDeliveryMethodInput } from '../data/gateway/input/create-delivery-method.input.ts';
import type { UpdateDeliveryMethodInput } from '../data/gateway/input/update-delivery-method.input.ts';
import type { CreatePickupPointInput } from '../data/gateway/input/create-pickup-point.input.ts';
import type { UpdatePickupPointInput } from '../data/gateway/input/update-pickup-point.input.ts';
import type { SetShopDeliveryOptionInput } from '../data/gateway/input/set-shop-delivery-option.input.ts';
import type { SetShopPickupPointInput } from '../data/gateway/input/set-shop-pickup-point.input.ts';
import type { FulfillmentQueryInput } from '../data/gateway/input/fulfillment-query.input.ts';

export abstract class FulfillmentServiceInterface {
  abstract saveShopSettings(shopUuid: string, input: SaveShopSettingsInput): Promise<ShopSettingsResultEntity>;

  abstract shopSummaries(shopUuids: string[]): Promise<ShopReceivingSummaryEntity[]>;

  abstract methods(query?: FulfillmentQueryInput): Promise<DeliveryMethodPageEntity>;
  abstract method(code: string): Promise<DeliveryMethodEntity>;
  abstract createMethod(input: CreateDeliveryMethodInput): Promise<DeliveryMethodEntity>;
  abstract updateMethod(code: string, input: UpdateDeliveryMethodInput): Promise<DeliveryMethodEntity>;
  abstract pickupPoints(query?: FulfillmentQueryInput): Promise<PickupPointPageEntity>;
  abstract pickupPoint(uuid: string): Promise<PickupPointEntity>;
  abstract createPickupPoint(input: CreatePickupPointInput): Promise<PickupPointEntity>;
  abstract updatePickupPoint(uuid: string, input: UpdatePickupPointInput): Promise<PickupPointEntity>;
  abstract shopMethodSettings(shopUuid: string, query?: FulfillmentQueryInput): Promise<ShopMethodSettingPageEntity>;
  abstract shopMethodSetting(shopUuid: string, code: string): Promise<ShopMethodSettingEntity>;
  abstract setShopOption(
    shopUuid: string,
    code: string,
    input: SetShopDeliveryOptionInput,
  ): Promise<ShopDeliveryOptionEntity>;
  abstract shopPickupPointSettings(
    shopUuid: string,
    query?: FulfillmentQueryInput,
  ): Promise<ShopPickupPointSettingPageEntity>;
  abstract shopPickupPointSetting(shopUuid: string, uuid: string): Promise<ShopPickupPointSettingEntity>;
  abstract setShopPickupPoint(
    shopUuid: string,
    uuid: string,
    input: SetShopPickupPointInput,
  ): Promise<ShopPickupPointEntity>;
}
