import * as yup from 'yup';

import type { SearchFormData } from './form.types';

export const schema: yup.ObjectSchema<SearchFormData> = yup.object({
  search: yup.string().trim().max(256, 'Не более 256 символов').defined(),
  status: yup.string().defined(),
});
