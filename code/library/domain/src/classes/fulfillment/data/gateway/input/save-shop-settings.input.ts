import type { CommandInput } from './command.input.ts';

export interface SaveShopSettingsInput extends CommandInput {
  methods: { methodCode: string; expectedVersion: string; enabled: boolean }[];
  pickupPoints: { pickupPointUuid: string; expectedVersion: string; enabled: boolean }[];
}
