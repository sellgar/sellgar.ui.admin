import React from 'react';
import * as RHF from 'react-hook-form';
import { Caption, Field, Label } from '@sellgar/kit';
import { MarkdownEditor } from '@sellgar/kit/md';

import type { VariantFormInput } from '../../../classes/controller/variant-modify/input/variant-form.input.ts';

export const Description: React.FC = () => {
  const {
    control,
    formState: { isSubmitting },
  } = RHF.useFormContext<VariantFormInput>();
  const labelId = React.useId();
  const errorId = React.useId();

  return (
    <RHF.Controller
      control={control}
      name={'description'}
      render={({ field, fieldState: { error } }) => (
        <Field>
          <Field.Label>
            <div id={labelId}>
              <Label label={'Описание варианта'} />
            </div>
          </Field.Label>
          <Field.Content>
            <MarkdownEditor
              ref={field.ref}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              disabled={field.disabled || isSubmitting}
              aria-labelledby={labelId}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : void 0}
            />
          </Field.Content>
          {error && (
            <Field.Caption>
              <div id={errorId} role={'alert'}>
                <Caption state={'destructive'} caption={error.message} />
              </div>
            </Field.Caption>
          )}
        </Field>
      )}
    />
  );
};
