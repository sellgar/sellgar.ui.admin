import { Inject, Injectable, RequestExecutorInterface } from '@sellgar/app';
import { plainToInstance, type ClassConstructor } from 'class-transformer';
import { isUUID, validateOrReject } from 'class-validator';

import { ShopSettingsResultEntity } from '../../domain/shop-settings-result.entity.ts';
import type { SaveShopSettingsInput } from './input/save-shop-settings.input.ts';
import { SaveShopSettingsDto } from './dto/save-shop-settings.dto.ts';
import { ConfigInterface } from '../../../../infrastructure/config/config.interface.ts';
import { DeviceServiceInterface } from '../../../../infrastructure/device/service/device-service.interface.ts';
import { HttpRequest } from '../../../../infrastructure/http-client';
import { ShopReceivingSummaryEntity } from '../../domain/shop-receiving-summary.entity.ts';
import { DeliveryMethodEntity } from '../../domain/delivery-method.entity.ts';
import { DeliveryMethodPageEntity } from '../../domain/delivery-method-page.entity.ts';
import { PickupPointEntity } from '../../domain/pickup-point.entity.ts';
import { PickupPointPageEntity } from '../../domain/pickup-point-page.entity.ts';
import { ShopDeliveryOptionEntity } from '../../domain/shop-delivery-option.entity.ts';
import { ShopMethodSettingEntity } from '../../domain/shop-method-setting.entity.ts';
import { ShopMethodSettingPageEntity } from '../../domain/shop-method-setting-page.entity.ts';
import { ShopPickupPointEntity } from '../../domain/shop-pickup-point.entity.ts';
import { ShopPickupPointSettingEntity } from '../../domain/shop-pickup-point-setting.entity.ts';
import { ShopPickupPointSettingPageEntity } from '../../domain/shop-pickup-point-setting-page.entity.ts';
import type { CreateDeliveryMethodInput } from './input/create-delivery-method.input.ts';
import type { UpdateDeliveryMethodInput } from './input/update-delivery-method.input.ts';
import type { CreatePickupPointInput } from './input/create-pickup-point.input.ts';
import type { UpdatePickupPointInput } from './input/update-pickup-point.input.ts';
import type { SetShopDeliveryOptionInput } from './input/set-shop-delivery-option.input.ts';
import type { SetShopPickupPointInput } from './input/set-shop-pickup-point.input.ts';
import type { FulfillmentQueryInput } from './input/fulfillment-query.input.ts';
import { CreateDeliveryMethodDto } from './dto/create-delivery-method.dto.ts';
import { UpdateDeliveryMethodDto } from './dto/update-delivery-method.dto.ts';
import { CreatePickupPointDto } from './dto/create-pickup-point.dto.ts';
import { UpdatePickupPointDto } from './dto/update-pickup-point.dto.ts';
import { SetShopDeliveryOptionDto } from './dto/set-shop-delivery-option.dto.ts';
import { SetShopPickupPointDto } from './dto/set-shop-pickup-point.dto.ts';
import { ShopSummariesDto } from './dto/shop-summaries.dto.ts';
import { FulfillmentQueryDto } from './dto/fulfillment-query.dto.ts';
import { FulfillmentGatewayInterface } from './fulfillment-gateway.interface.ts';

@Injectable()
export class FulfillmentGateway implements FulfillmentGatewayInterface {
  constructor(
    @Inject(ConfigInterface) private readonly config: ConfigInterface,
    @Inject(DeviceServiceInterface) private readonly device: DeviceServiceInterface,
    @Inject(RequestExecutorInterface) private readonly executor: RequestExecutorInterface,
  ) {}

  async saveShopSettings(shopUuid: string, input: SaveShopSettingsInput): Promise<ShopSettingsResultEntity> {
    this.uuid(shopUuid);
    const dto = await this.toDto(SaveShopSettingsDto, input);
    const result = await this.run(`fulfillment:saveShopSettings:${shopUuid}`, (request) =>
      request.put(this.baseUrl + `/shops/${shopUuid}/settings`, dto),
    );
    return this.toEntity(ShopSettingsResultEntity, result);
  }

  async shopSummaries(shopUuids: string[]): Promise<ShopReceivingSummaryEntity[]> {
    if (!shopUuids.length) return [];
    const dto = await this.toDto(ShopSummariesDto, { shopUuids });
    const result = await this.run(`fulfillment:shopSummaries:${dto.shopUuids.join(',')}`, (request) =>
      request.get(this.baseUrl + '/shop-summaries', { params: { shopUuids: dto.shopUuids.join(',') } }),
    );
    if (!Array.isArray(result)) throw new Error('Некорректный ответ сервиса исполнения');
    return Promise.all(result.map((item) => this.toEntity(ShopReceivingSummaryEntity, item)));
  }

  async methods(query?: FulfillmentQueryInput): Promise<DeliveryMethodPageEntity> {
    const dto = await this.toDto(FulfillmentQueryDto, query ?? {});
    const result = await this.run(`fulfillment:methods:/methods:`, (request) =>
      request.get(this.baseUrl + `/methods`, { params: dto }),
    );
    return this.toEntity(DeliveryMethodPageEntity, result);
  }

  async method(code: string): Promise<DeliveryMethodEntity> {
    if (!code || code.length > 64) throw new Error('Некорректный способ получения');
    const result = await this.run(`fulfillment:method:/methods/${code}:`, (request) =>
      request.get(this.baseUrl + `/methods/${encodeURIComponent(code)}`),
    );
    return this.toEntity(DeliveryMethodEntity, result);
  }

  async createMethod(input: CreateDeliveryMethodInput): Promise<DeliveryMethodEntity> {
    const dto = await this.toDto(CreateDeliveryMethodDto, input);
    const result = await this.run(`fulfillment:createMethod:/methods:`, (request) =>
      request.post(this.baseUrl + `/methods`, dto),
    );
    return this.toEntity(DeliveryMethodEntity, result);
  }

  async updateMethod(code: string, input: UpdateDeliveryMethodInput): Promise<DeliveryMethodEntity> {
    if (!code || code.length > 64) throw new Error('Некорректный способ получения');
    const dto = await this.toDto(UpdateDeliveryMethodDto, input);
    const result = await this.run(`fulfillment:updateMethod:/methods/${code}:`, (request) =>
      request.patch(this.baseUrl + `/methods/${encodeURIComponent(code)}`, dto),
    );
    return this.toEntity(DeliveryMethodEntity, result);
  }

  async pickupPoints(query?: FulfillmentQueryInput): Promise<PickupPointPageEntity> {
    const dto = await this.toDto(FulfillmentQueryDto, query ?? {});
    const result = await this.run(`fulfillment:pickupPoints:/pickup-points:`, (request) =>
      request.get(this.baseUrl + `/pickup-points`, { params: dto }),
    );
    return this.toEntity(PickupPointPageEntity, result);
  }

  async pickupPoint(uuid: string): Promise<PickupPointEntity> {
    this.uuid(uuid);
    const result = await this.run(`fulfillment:pickupPoint:/pickup-points/${uuid}:`, (request) =>
      request.get(this.baseUrl + `/pickup-points/${uuid}`),
    );
    return this.toEntity(PickupPointEntity, result);
  }

  async createPickupPoint(input: CreatePickupPointInput): Promise<PickupPointEntity> {
    const dto = await this.toDto(CreatePickupPointDto, input);
    const result = await this.run(`fulfillment:createPickupPoint:/pickup-points:`, (request) =>
      request.post(this.baseUrl + `/pickup-points`, dto),
    );
    return this.toEntity(PickupPointEntity, result);
  }

  async updatePickupPoint(uuid: string, input: UpdatePickupPointInput): Promise<PickupPointEntity> {
    this.uuid(uuid);
    const dto = await this.toDto(UpdatePickupPointDto, input);
    const result = await this.run(`fulfillment:updatePickupPoint:/pickup-points/${uuid}:`, (request) =>
      request.patch(this.baseUrl + `/pickup-points/${uuid}`, dto),
    );
    return this.toEntity(PickupPointEntity, result);
  }

  async shopMethodSettings(shopUuid: string, query?: FulfillmentQueryInput): Promise<ShopMethodSettingPageEntity> {
    this.uuid(shopUuid);
    const dto = await this.toDto(FulfillmentQueryDto, query ?? {});
    const result = await this.run(`fulfillment:shopMethodSettings:/shops/${shopUuid}/method-settings:`, (request) =>
      request.get(this.baseUrl + `/shops/${shopUuid}/method-settings`, { params: dto }),
    );
    return this.toEntity(ShopMethodSettingPageEntity, result);
  }

  async shopMethodSetting(shopUuid: string, code: string): Promise<ShopMethodSettingEntity> {
    this.uuid(shopUuid);
    if (!code || code.length > 64) throw new Error('Некорректный способ получения');
    const result = await this.run(
      `fulfillment:shopMethodSetting:/shops/${shopUuid}/method-settings/${code}:`,
      (request) => request.get(this.baseUrl + `/shops/${shopUuid}/method-settings/${encodeURIComponent(code)}`),
    );
    return this.toEntity(ShopMethodSettingEntity, result);
  }

  async setShopOption(
    shopUuid: string,
    code: string,
    input: SetShopDeliveryOptionInput,
  ): Promise<ShopDeliveryOptionEntity> {
    this.uuid(shopUuid);
    if (!code || code.length > 64) throw new Error('Некорректный способ получения');
    const dto = await this.toDto(SetShopDeliveryOptionDto, input);
    const result = await this.run(`fulfillment:setShopOption:/shops/${shopUuid}/options/${code}:`, (request) =>
      request.put(this.baseUrl + `/shops/${shopUuid}/options/${encodeURIComponent(code)}`, dto),
    );
    return this.toEntity(ShopDeliveryOptionEntity, result);
  }

  async shopPickupPointSettings(
    shopUuid: string,
    query?: FulfillmentQueryInput,
  ): Promise<ShopPickupPointSettingPageEntity> {
    this.uuid(shopUuid);
    const dto = await this.toDto(FulfillmentQueryDto, query ?? {});
    const result = await this.run(
      `fulfillment:shopPickupPointSettings:/shops/${shopUuid}/pickup-point-settings:`,
      (request) => request.get(this.baseUrl + `/shops/${shopUuid}/pickup-point-settings`, { params: dto }),
    );
    return this.toEntity(ShopPickupPointSettingPageEntity, result);
  }

  async shopPickupPointSetting(shopUuid: string, uuid: string): Promise<ShopPickupPointSettingEntity> {
    this.uuid(shopUuid);
    this.uuid(uuid);
    const result = await this.run(
      `fulfillment:shopPickupPointSetting:/shops/${shopUuid}/pickup-point-settings/${uuid}:`,
      (request) => request.get(this.baseUrl + `/shops/${shopUuid}/pickup-point-settings/${uuid}`),
    );
    return this.toEntity(ShopPickupPointSettingEntity, result);
  }

  async setShopPickupPoint(
    shopUuid: string,
    uuid: string,
    input: SetShopPickupPointInput,
  ): Promise<ShopPickupPointEntity> {
    this.uuid(shopUuid);
    this.uuid(uuid);
    const dto = await this.toDto(SetShopPickupPointDto, input);
    const result = await this.run(
      `fulfillment:setShopPickupPoint:/shops/${shopUuid}/pickup-points/${uuid}:`,
      (request) => request.put(this.baseUrl + `/shops/${shopUuid}/pickup-points/${uuid}`, dto),
    );
    return this.toEntity(ShopPickupPointEntity, result);
  }

  private get baseUrl(): string {
    return this.config.get('GATEWAY_API') + '/v1/fulfillment';
  }

  private run(scope: string, request: (http: HttpRequest) => Promise<unknown>): Promise<unknown> {
    return this.executor.run({ scope }, ({ signal }) =>
      request(new HttpRequest({ deviceId: this.device.getUniqueId(), signal })),
    );
  }

  private uuid(value: string): void {
    if (!isUUID(value)) throw new Error('Некорректный идентификатор');
  }

  private async toDto<T extends object>(type: ClassConstructor<T>, input: object): Promise<T> {
    const dto = plainToInstance(type, input, { excludeExtraneousValues: true, exposeUnsetFields: false });
    await validateOrReject(dto);
    return dto;
  }

  private async toEntity<T extends object>(type: ClassConstructor<T>, value: unknown): Promise<T> {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new Error('Некорректный ответ сервиса исполнения');
    }
    const entity = plainToInstance(type, value, { excludeExtraneousValues: true });
    await validateOrReject(entity);
    return entity;
  }
}
