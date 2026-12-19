import type { ShopLegalForm } from '../../../domain/shop-legal-form.enum.ts';

export interface ShopLegalDetailsInput {
  legalForm: ShopLegalForm;
  legalName?: string | null;
  entrepreneurFullName?: string | null;
  registrationAuthority?: string | null;
  inn: string;
  kpp?: string | null;
  ogrn?: string | null;
  ogrnip?: string | null;
  legalAddress: string;
  actualLocation?: string | null;
  email?: string | null;
  phone?: string | null;
}
