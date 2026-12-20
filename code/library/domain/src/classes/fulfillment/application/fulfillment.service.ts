import { Inject, Injectable } from '@sellgar/app';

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
import { FulfillmentGatewayInterface } from '../data/gateway/fulfillment-gateway.interface.ts';
import { FulfillmentServiceInterface } from './fulfillment-service.interface.ts';

@Injectable()
export class FulfillmentService implements FulfillmentServiceInterface {
  constructor(@Inject(FulfillmentGatewayInterface) private readonly gateway: FulfillmentGatewayInterface) {}

  saveShopSettings(shopUuid: string, input: SaveShopSettingsInput): Promise<ShopSettingsResultEntity> {
    return this.gateway.saveShopSettings(shopUuid, input);
  }

  shopSummaries(shopUuids: string[]): Promise<ShopReceivingSummaryEntity[]> {
    return this.gateway.shopSummaries(shopUuids);
  }

  methods(query?: FulfillmentQueryInput): Promise<DeliveryMethodPageEntity> {
    return this.gateway.methods(query);
  }

  method(code: string): Promise<DeliveryMethodEntity> {
    return this.gateway.method(code);
  }

  createMethod(input: CreateDeliveryMethodInput): Promise<DeliveryMethodEntity> {
    return this.gateway.createMethod(input);
  }

  updateMethod(code: string, input: UpdateDeliveryMethodInput): Promise<DeliveryMethodEntity> {
    return this.gateway.updateMethod(code, input);
  }

  pickupPoints(query?: FulfillmentQueryInput): Promise<PickupPointPageEntity> {
    return this.gateway.pickupPoints(query);
  }

  pickupPoint(uuid: string): Promise<PickupPointEntity> {
    return this.gateway.pickupPoint(uuid);
  }

  createPickupPoint(input: CreatePickupPointInput): Promise<PickupPointEntity> {
    return this.gateway.createPickupPoint(input);
  }

  updatePickupPoint(uuid: string, input: UpdatePickupPointInput): Promise<PickupPointEntity> {
    return this.gateway.updatePickupPoint(uuid, input);
  }

  shopMethodSettings(shopUuid: string, query?: FulfillmentQueryInput): Promise<ShopMethodSettingPageEntity> {
    return this.gateway.shopMethodSettings(shopUuid, query);
  }

  shopMethodSetting(shopUuid: string, code: string): Promise<ShopMethodSettingEntity> {
    return this.gateway.shopMethodSetting(shopUuid, code);
  }

  setShopOption(shopUuid: string, code: string, input: SetShopDeliveryOptionInput): Promise<ShopDeliveryOptionEntity> {
    return this.gateway.setShopOption(shopUuid, code, input);
  }

  shopPickupPointSettings(shopUuid: string, query?: FulfillmentQueryInput): Promise<ShopPickupPointSettingPageEntity> {
    return this.gateway.shopPickupPointSettings(shopUuid, query);
  }

  shopPickupPointSetting(shopUuid: string, uuid: string): Promise<ShopPickupPointSettingEntity> {
    return this.gateway.shopPickupPointSetting(shopUuid, uuid);
  }

  setShopPickupPoint(shopUuid: string, uuid: string, input: SetShopPickupPointInput): Promise<ShopPickupPointEntity> {
    return this.gateway.setShopPickupPoint(shopUuid, uuid, input);
  }
}
