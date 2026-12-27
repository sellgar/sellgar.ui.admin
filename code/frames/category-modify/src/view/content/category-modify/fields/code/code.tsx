import React from 'react';
import * as ReactHookForm from 'react-hook-form';

import { useLoaderData } from '@sellgar/app/react';
import { Caption, Field, Input, Label } from '@sellgar/kit';

import { Form } from '@library/design';

import { CategoryModifyControllerInterface } from '../../../../../classes/controller/category-modify/category-modify-controller.interface';
import type { IFormData } from '../../form.schema';

export const Code: React.FC = () => {
  const { category } = useLoaderData(CategoryModifyControllerInterface);
  const methods = ReactHookForm.useFormContext<IFormData>();
  const caption = category
    ? 'Часть ссылки на категорию. Изменение кода изменит её адрес на витрине.'
    : 'Часть ссылки на категорию. Оставьте пустым — код будет создан из названия.';

  return (
    <Form.Fields>
      <Form.Fields.Field>
        <ReactHookForm.Controller
          name="code"
          control={methods.control}
          render={({ field, fieldState: { error } }) => (
            <Field>
              <Field.Label>
                <Label label="Код категории" />
              </Field.Label>
              <Field.Content>
                <Input
                  {...field}
                  id="category-code"
                  aria-label="Код категории"
                  aria-invalid={Boolean(error)}
                  aria-describedby="category-code-caption"
                  autoCapitalize="none"
                  autoComplete="off"
                  spellCheck={false}
                  target={error ? 'destructive' : undefined}
                  size="md"
                  placeholder="smartfony"
                />
              </Field.Content>
              <Field.Caption>
                <div id="category-code-caption">
                  <Caption state={error ? 'destructive' : undefined} caption={error?.message ?? caption} />
                </div>
              </Field.Caption>
            </Field>
          )}
        />
      </Form.Fields.Field>
    </Form.Fields>
  );
};
