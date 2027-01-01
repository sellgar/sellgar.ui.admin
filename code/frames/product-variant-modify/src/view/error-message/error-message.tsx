import React from 'react';

import { isHttpException } from '@sellgar/app';
import { useSubmit } from '@sellgar/app/react';
import { Caption } from '@sellgar/kit';

import { VariantModifyControllerInterface } from '../../classes/controller/variant-modify/variant-modify-controller.interface';
import s from './default.module.css';

export const ErrorMessage: React.FC = () => {
  const submit = useSubmit(VariantModifyControllerInterface);
  const error = submit.error;

  if (!error) return null;

  let message = 'Не удалось сохранить вариант. Попробуйте ещё раз.';

  if (isHttpException(error)) {
    const response = error.response;

    if (typeof response === 'object' && response !== null && 'message' in response) {
      if (typeof response.message === 'string') message = response.message;
      if (Array.isArray(response.message))
        message = response.message.filter((item) => typeof item === 'string').join('. ');
    }
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className={s.wrapper} role="alert">
      <Caption state="destructive" caption={message} />
    </div>
  );
};
