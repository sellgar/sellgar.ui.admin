import { Caption, Field, Input, Label } from '@sellgar/kit';
import { AtLineIcon } from '@sellgar/kit/icons';

import React from 'react';
import * as ReactHookForm from 'react-hook-form';

import type { SignInInput } from '../../../../classes/controller/sign-in/input/sign-in.input.ts';

export const Login: React.FC = () => {
  const {
    register,
    formState: { errors, isSubmitting },
  } = ReactHookForm.useFormContext<SignInInput>();
  const errorMessage = errors.login?.message;

  return (
    <Field>
      <Field.Label>
        <Label label={'Email'} />
      </Field.Label>
      <Field.Content>
        <Input
          {...register('login')}
          aria-label={'Email'}
          aria-invalid={Boolean(errorMessage)}
          aria-describedby={errorMessage ? 'sign-in-login-error' : undefined}
          target={errorMessage ? 'destructive' : undefined}
          leadIcon={<AtLineIcon />}
          size={'md'}
          autoFocus={true}
          type={'email'}
          autoComplete={'email'}
          placeholder={'Email'}
          disabled={isSubmitting}
        />
      </Field.Content>
      {errorMessage && (
        <Field.Caption>
          <div id={'sign-in-login-error'} role={'alert'}>
            <Caption size={'m'} state={'destructive'} caption={errorMessage} />
          </div>
        </Field.Caption>
      )}
    </Field>
  );
};
