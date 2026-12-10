import * as yup from 'yup';

import type { SignInInput } from '../../classes/controller/sign-in/input/sign-in.input.ts';

export const schema: yup.ObjectSchema<SignInInput> = yup
  .object({
    login: yup.string().trim().email('Введите email в формате name@example.ru').required('Введите email'),
    password: yup.string().required('Введите пароль'),
  })
  .required();
