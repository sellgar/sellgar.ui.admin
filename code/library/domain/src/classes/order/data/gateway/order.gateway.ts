import { plainToInstance, type ClassConstructor } from 'class-transformer';
import { isUUID, validateOrReject } from 'class-validator';

import { Inject, Injectable, RequestExecutorInterface } from '@sellgar/app';

import { ConfigInterface } from '../../../../infrastructure/config/config.interface.ts';
import { DeviceServiceInterface } from '../../../../infrastructure/device/service/device-service.interface.ts';
import { HttpRequest } from '../../../../infrastructure/http-client';
import { OrderDetailEntity } from '../../domain/order-detail.entity.ts';
import { OrderPageEntity } from '../../domain/order-page.entity.ts';
import { OrderGatewayInterface } from './order-gateway.interface.ts';
import { ManageOrderDto } from './dto/manage-order.dto.ts';
import type { ManageOrderInput } from './input/manage-order.input.ts';
import { OrderQueryDto } from './dto/order-query.dto.ts';
import type { OrderQueryInput } from './input/order-query.input.ts';

@Injectable()
export class OrderGateway implements OrderGatewayInterface {
  constructor(
    @Inject(ConfigInterface) private readonly config: ConfigInterface,
    @Inject(DeviceServiceInterface) private readonly deviceService: DeviceServiceInterface,
    @Inject(RequestExecutorInterface) private readonly requestExecutor: RequestExecutorInterface,
  ) {}

  async getAll(query?: OrderQueryInput): Promise<OrderPageEntity> {
    const dto = await this.toDto(OrderQueryDto, query ?? {});
    const result = await this.requestExecutor.run({ scope: 'orders:list' }, ({ signal }) => {
      const request = new HttpRequest({ deviceId: this.deviceService.getUniqueId(), signal });
      return request.get(this.config.get('GATEWAY_API') + '/v1/orders', { params: dto });
    });

    return this.toEntity(OrderPageEntity, result);
  }

  async findByUuid(uuid: string): Promise<OrderDetailEntity> {
    this.validateUuid(uuid);
    const result = await this.requestExecutor.run({ scope: `order:${uuid}` }, ({ signal }) => {
      const request = new HttpRequest({ deviceId: this.deviceService.getUniqueId(), signal });
      return request.get(this.config.get('GATEWAY_API') + '/v1/orders/' + uuid);
    });

    return this.toEntity(OrderDetailEntity, result);
  }

  async manage(uuid: string, input: ManageOrderInput): Promise<OrderDetailEntity> {
    this.validateUuid(uuid);
    const dto = await this.toDto(ManageOrderDto, input);
    const { kind, ...body } = dto;
    const result = await this.requestExecutor.run({ scope: `order:manage:${uuid}` }, ({ signal }) => {
      const request = new HttpRequest({ deviceId: this.deviceService.getUniqueId(), signal });
      return request.post(this.config.get('GATEWAY_API') + `/v1/orders/${uuid}/${kind}`, body);
    });

    return this.toEntity(OrderDetailEntity, result);
  }

  private validateUuid(uuid: string): void {
    if (!isUUID(uuid)) throw new Error('Invalid order UUID');
  }

  private async toDto<T extends object>(type: ClassConstructor<T>, input: object): Promise<T> {
    const dto = plainToInstance(type, input, { exposeUnsetFields: false, excludeExtraneousValues: true });
    await validateOrReject(dto);

    return dto;
  }

  private async toEntity<T extends object>(type: ClassConstructor<T>, result: unknown): Promise<T> {
    const entity = plainToInstance(type, result, { excludeExtraneousValues: true });
    await validateOrReject(entity);

    return entity;
  }
}
