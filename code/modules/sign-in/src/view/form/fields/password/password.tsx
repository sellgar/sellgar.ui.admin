import { Caption, Field, Input, Label } from '@sellgar/kit';
import { Lock2LineIcon } from '@sellgar/kit/icons';

import React from 'react';
import * as ReactHookForm from 'react-hook-form';

import type { SignInInput } from '../../../../classes/controller/sign-in/input/sign-in.input.ts';

export const Password: React.FC = () => {
  const {
    register,
    formState: { errors, isSubmitting },
  } = ReactHookForm.useFormContext<SignInInput>();
  const passwordError = errors.password?.message;
  const errorMessage = passwordError ?? errors.root?.server?.message;

  return (
    <Field>
      <Field.Label>
        <Label label={'Пароль'} />
      </Field.Label>
      <Field.Content>
        <Input
          {...register('password')}
          aria-label={'Пароль'}
          aria-invalid={Boolean(passwordError)}
          aria-describedby={errorMessage ? 'sign-in-password-error' : undefined}
          target={passwordError ? 'destructive' : undefined}
          leadIcon={<Lock2LineIcon />}
          size={'md'}
          type={'password'}
          autoComplete={'current-password'}
          placeholder={'Пароль'}
          disabled={isSubmitting}
        />
      </Field.Content>
      {errorMessage && (
        <Field.Caption>
          <div id={'sign-in-password-error'} role={'alert'}>
            <Caption size={'m'} state={'destructive'} caption={errorMessage} />
          </div>
        </Field.Caption>
      )}
    </Field>
  );
};
