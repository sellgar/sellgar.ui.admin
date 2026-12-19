import { Inject, Injectable, RequestExecutorInterface } from '@sellgar/app';
import { plainToInstance, type ClassConstructor } from 'class-transformer';
import { isUUID, validateOrReject } from 'class-validator';

import { ShopCarrierSettingEntity } from '../../domain/shop-carrier-setting.entity.ts';
import { ShopCarrierSettingPageEntity } from '../../domain/shop-carrier-setting-page.entity.ts';
import { PickupPointDetailsEntity } from '../../domain/pickup-point-details.entity.ts';
import { ConfigInterface } from '../../../../infrastructure/config/config.interface.ts';
import { DeviceServiceInterface } from '../../../../infrastructure/device/service/device-service.interface.ts';
import { HttpRequest } from '../../../../infrastructure/http-client';
import type { CreateCarrierPickupPointInput } from './input/create-carrier-pickup-point.input.ts';
import type { CreateCarrierInput } from './input/create-carrier.input.ts';
import type { CreatePickupPointInput } from './input/create-pickup-point.input.ts';
import type { FulfillmentQueryInput } from './input/fulfillment-query.input.ts';
import type { SetShopCarrierInput } from './input/set-shop-carrier.input.ts';
import type { SetShopDeliveryOptionInput } from './input/set-shop-delivery-option.input.ts';
import type { UpdateCarrierPickupPointInput } from './input/update-carrier-pickup-point.input.ts';
import type { UpdateCarrierInput } from './input/update-carrier.input.ts';
import type { UpdateDeliveryMethodInput } from './input/update-delivery-method.input.ts';
import type { UpdatePickupPointInput } from './input/update-pickup-point.input.ts';
import { CarrierPageEntity } from '../../domain/carrier-page.entity.ts';
import { CarrierPickupPointPageEntity } from '../../domain/carrier-pickup-point-page.entity.ts';
import { CarrierPickupPointEntity } from '../../domain/carrier-pickup-point.entity.ts';
import { CarrierEntity } from '../../domain/carrier.entity.ts';
import { DeliveryMethodEntity } from '../../domain/delivery-method.entity.ts';
import { PickupPointPageEntity } from '../../domain/pickup-point-page.entity.ts';
import { PickupPointEntity } from '../../domain/pickup-point.entity.ts';
import { ShopCarrierPageEntity } from '../../domain/shop-carrier-page.entity.ts';
import { ShopCarrierEntity } from '../../domain/shop-carrier.entity.ts';
import { ShopDeliveryOptionEntity } from '../../domain/shop-delivery-option.entity.ts';
import { ShopPickupAddressPageEntity } from '../../domain/shop-pickup-address-page.entity.ts';
import { CreateCarrierPickupPointDto } from './dto/create-carrier-pickup-point.dto.ts';
import { CreateCarrierDto } from './dto/create-carrier.dto.ts';
import { CreatePickupPointDto } from './dto/create-pickup-point.dto.ts';
import { FulfillmentQueryDto } from './dto/fulfillment-query.dto.ts';
import { SetShopCarrierDto } from './dto/set-shop-carrier.dto.ts';
import { SetShopDeliveryOptionDto } from './dto/set-shop-delivery-option.dto.ts';
import { UpdateCarrierPickupPointDto } from './dto/update-carrier-pickup-point.dto.ts';
import { UpdateCarrierDto } from './dto/update-carrier.dto.ts';
import { UpdateDeliveryMethodDto } from './dto/update-delivery-method.dto.ts';
import { UpdatePickupPointDto } from './dto/update-pickup-point.dto.ts';
import { FulfillmentGatewayInterface } from './fulfillment-gateway.interface.ts';

@Injectable()
export class FulfillmentGateway implements FulfillmentGatewayInterface {
  constructor(
    @Inject(ConfigInterface) private readonly config: ConfigInterface,
    @Inject(DeviceServiceInterface) private readonly device: DeviceServiceInterface,
    @Inject(RequestExecutorInterface) private readonly executor: RequestExecutorInterface,
  ) {}

  async methods(): Promise<DeliveryMethodEntity[]> {
    const result = await this.run(`fulfillment:methods:`, (request) => request.get(this.baseUrl + '/methods'));
    if (!Array.isArray(result)) throw new Error('Некорректный ответ сервиса исполнения');
    return Promise.all(result.map((item) => this.toEntity(DeliveryMethodEntity, item)));
  }

  async updateMethod(
    code: DeliveryMethodEntity['code'],
    input: UpdateDeliveryMethodInput,
  ): Promise<DeliveryMethodEntity> {
    if (!['pickup', 'shipping'].includes(code)) throw new Error('Некорректный способ получения');
    const dto = await this.toDto(UpdateDeliveryMethodDto, input);
    const result = await this.run(`fulfillment:updateMethod:`, (request) =>
      request.patch(this.baseUrl + `/methods/${code}`, dto),
    );
    return this.toEntity(DeliveryMethodEntity, result);
  }

  async carriers(query?: FulfillmentQueryInput): Promise<CarrierPageEntity> {
    const dto = await this.toDto(FulfillmentQueryDto, query ?? {});
    const result = await this.run(`fulfillment:carriers:`, (request) =>
      request.get(this.baseUrl + '/carriers', { params: dto }),
    );
    return this.toEntity(CarrierPageEntity, result);
  }

  async carrier(uuid: string): Promise<CarrierEntity> {
    this.uuid(uuid);
    const result = await this.run(`fulfillment:carrier:${uuid}:`, (request) =>
      request.get(this.baseUrl + `/carriers/${uuid}`),
    );
    return this.toEntity(CarrierEntity, result);
  }

  async createCarrier(input: CreateCarrierInput): Promise<CarrierEntity> {
    const dto = await this.toDto(CreateCarrierDto, input);
    const result = await this.run(`fulfillment:createCarrier:`, (request) =>
      request.post(this.baseUrl + '/carriers', dto),
    );
    return this.toEntity(CarrierEntity, result);
  }

  async updateCarrier(uuid: string, input: UpdateCarrierInput): Promise<CarrierEntity> {
    this.uuid(uuid);
    const dto = await this.toDto(UpdateCarrierDto, input);
    const result = await this.run(`fulfillment:updateCarrier:${uuid}:`, (request) =>
      request.patch(this.baseUrl + `/carriers/${uuid}`, dto),
    );
    return this.toEntity(CarrierEntity, result);
  }

  async carrierPickupPoints(carrierUuid: string, query?: FulfillmentQueryInput): Promise<CarrierPickupPointPageEntity> {
    this.uuid(carrierUuid);
    const dto = await this.toDto(FulfillmentQueryDto, query ?? {});
    const result = await this.run(`fulfillment:carrierPickupPoints:${carrierUuid}:`, (request) =>
      request.get(this.baseUrl + `/carriers/${carrierUuid}/pickup-points`, { params: dto }),
    );
    return this.toEntity(CarrierPickupPointPageEntity, result);
  }

  async carrierPickupPoint(carrierUuid: string, uuid: string): Promise<CarrierPickupPointEntity> {
    this.uuid(carrierUuid);
    this.uuid(uuid);
    const result = await this.run(`fulfillment:carrierPickupPoint:${carrierUuid}:${uuid}:`, (request) =>
      request.get(this.baseUrl + `/carriers/${carrierUuid}/pickup-points/${uuid}`),
    );
    return this.toEntity(CarrierPickupPointEntity, result);
  }

  async createCarrierPickupPoint(
    carrierUuid: string,
    input: CreateCarrierPickupPointInput,
  ): Promise<CarrierPickupPointEntity> {
    this.uuid(carrierUuid);
    const dto = await this.toDto(CreateCarrierPickupPointDto, input);
    const result = await this.run(`fulfillment:createCarrierPickupPoint:${carrierUuid}:`, (request) =>
      request.post(this.baseUrl + `/carriers/${carrierUuid}/pickup-points`, dto),
    );
    return this.toEntity(CarrierPickupPointEntity, result);
  }

  async updateCarrierPickupPoint(
    carrierUuid: string,
    uuid: string,
    input: UpdateCarrierPickupPointInput,
  ): Promise<CarrierPickupPointEntity> {
    this.uuid(carrierUuid);
    this.uuid(uuid);
    const dto = await this.toDto(UpdateCarrierPickupPointDto, input);
    const result = await this.run(`fulfillment:updateCarrierPickupPoint:${carrierUuid}:${uuid}:`, (request) =>
      request.patch(this.baseUrl + `/carriers/${carrierUuid}/pickup-points/${uuid}`, dto),
    );
    return this.toEntity(CarrierPickupPointEntity, result);
  }

  async shopOptions(shopUuid: string): Promise<ShopDeliveryOptionEntity[]> {
    this.uuid(shopUuid);
    const result = await this.run(`fulfillment:shopOptions:${shopUuid}:`, (request) =>
      request.get(this.baseUrl + `/shops/${shopUuid}/options`),
    );
    if (!Array.isArray(result)) throw new Error('Некорректный ответ сервиса исполнения');
    return Promise.all(result.map((item) => this.toEntity(ShopDeliveryOptionEntity, item)));
  }

  async setShopOption(
    shopUuid: string,
    code: DeliveryMethodEntity['code'],
    input: SetShopDeliveryOptionInput,
  ): Promise<ShopDeliveryOptionEntity> {
    this.uuid(shopUuid);
    if (!['pickup', 'shipping'].includes(code)) throw new Error('Некорректный способ получения');
    const dto = await this.toDto(SetShopDeliveryOptionDto, input);
    const result = await this.run(`fulfillment:setShopOption:${shopUuid}:`, (request) =>
      request.put(this.baseUrl + `/shops/${shopUuid}/options/${code}`, dto),
    );
    return this.toEntity(ShopDeliveryOptionEntity, result);
  }

  async shopCarrierSettings(shopUuid: string, query?: FulfillmentQueryInput): Promise<ShopCarrierSettingPageEntity> {
    this.uuid(shopUuid);
    const dto = await this.toDto(FulfillmentQueryDto, query ?? {});
    const result = await this.run(`fulfillment:shop-carrier-settings:${shopUuid}:${JSON.stringify(dto)}`, (request) =>
      request.get(this.baseUrl + `/shops/${shopUuid}/carrier-settings`, { params: dto }),
    );
    return this.toEntity(ShopCarrierSettingPageEntity, result);
  }

  async shopCarrierSetting(shopUuid: string, carrierUuid: string): Promise<ShopCarrierSettingEntity> {
    this.uuid(shopUuid);
    this.uuid(carrierUuid);
    const result = await this.run(`fulfillment:shop-carrier-setting:${shopUuid}:${carrierUuid}`, (request) =>
      request.get(this.baseUrl + `/shops/${shopUuid}/carrier-settings/${carrierUuid}`),
    );
    return this.toEntity(ShopCarrierSettingEntity, result);
  }

  async shopCarriers(shopUuid: string, query?: FulfillmentQueryInput): Promise<ShopCarrierPageEntity> {
    this.uuid(shopUuid);
    const dto = await this.toDto(FulfillmentQueryDto, query ?? {});
    const result = await this.run(`fulfillment:shopCarriers:${shopUuid}:`, (request) =>
      request.get(this.baseUrl + `/shops/${shopUuid}/carriers`, { params: dto }),
    );
    return this.toEntity(ShopCarrierPageEntity, result);
  }

  async setShopCarrier(shopUuid: string, carrierUuid: string, input: SetShopCarrierInput): Promise<ShopCarrierEntity> {
    this.uuid(shopUuid);
    this.uuid(carrierUuid);
    const dto = await this.toDto(SetShopCarrierDto, input);
    const result = await this.run(`fulfillment:setShopCarrier:${shopUuid}:${carrierUuid}:`, (request) =>
      request.put(this.baseUrl + `/shops/${shopUuid}/carriers/${carrierUuid}`, dto),
    );
    return this.toEntity(ShopCarrierEntity, result);
  }

  async shopAddresses(shopUuid: string, query?: FulfillmentQueryInput): Promise<ShopPickupAddressPageEntity> {
    this.uuid(shopUuid);
    const dto = await this.toDto(FulfillmentQueryDto, query ?? {});
    const result = await this.run(`fulfillment:shopAddresses:${shopUuid}:`, (request) =>
      request.get(this.baseUrl + `/shops/${shopUuid}/addresses`, { params: dto }),
    );
    return this.toEntity(ShopPickupAddressPageEntity, result);
  }

  async pickupPoints(shopUuid: string, query?: FulfillmentQueryInput): Promise<PickupPointPageEntity> {
    this.uuid(shopUuid);
    const dto = await this.toDto(FulfillmentQueryDto, query ?? {});
    const result = await this.run(`fulfillment:pickupPoints:${shopUuid}:`, (request) =>
      request.get(this.baseUrl + `/shops/${shopUuid}/pickup-points`, { params: dto }),
    );
    return this.toEntity(PickupPointPageEntity, result);
  }

  async pickupPoint(shopUuid: string, uuid: string): Promise<PickupPointDetailsEntity> {
    this.uuid(shopUuid);
    this.uuid(uuid);
    const result = await this.run(`fulfillment:pickupPoint:${shopUuid}:${uuid}:`, (request) =>
      request.get(this.baseUrl + `/shops/${shopUuid}/pickup-points/${uuid}`),
    );
    return this.toEntity(PickupPointDetailsEntity, result);
  }

  async createPickupPoint(shopUuid: string, input: CreatePickupPointInput): Promise<PickupPointEntity> {
    this.uuid(shopUuid);
    const dto = await this.toDto(CreatePickupPointDto, input);
    const result = await this.run(`fulfillment:createPickupPoint:${shopUuid}:`, (request) =>
      request.post(this.baseUrl + `/shops/${shopUuid}/pickup-points`, dto),
    );
    return this.toEntity(PickupPointEntity, result);
  }

  async updatePickupPoint(shopUuid: string, uuid: string, input: UpdatePickupPointInput): Promise<PickupPointEntity> {
    this.uuid(shopUuid);
    this.uuid(uuid);
    const dto = await this.toDto(UpdatePickupPointDto, input);
    const result = await this.run(`fulfillment:updatePickupPoint:${shopUuid}:${uuid}:`, (request) =>
      request.patch(this.baseUrl + `/shops/${shopUuid}/pickup-points/${uuid}`, dto),
    );
    return this.toEntity(PickupPointEntity, result);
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
