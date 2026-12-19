import type { ShopLegalForm } from '@library/domain';

import type { ShopContactFormInput } from './shop-contact-form.input.ts';
import type { ShopAddressFormInput } from './shop-address-form.input.ts';

export interface ShopFormInput {
  version?: number;
  name: string;
  legalForm: ShopLegalForm;
  legalName: string;
  entrepreneurFullName: string;
  registrationAuthority: string;
  inn: string;
  kpp: string;
  ogrn: string;
  ogrnip: string;
  legalAddress: string;
  actualLocation: string;
  email: string;
  phone: string;
  contacts: ShopContactFormInput[];
  addresses: ShopAddressFormInput[];
}
