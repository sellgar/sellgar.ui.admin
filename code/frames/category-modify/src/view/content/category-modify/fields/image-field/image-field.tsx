import React from 'react';
import * as RHF from 'react-hook-form';
import { useDependency } from '@sellgar/app/react';
import { Caption, Field, Label } from '@sellgar/kit';
import { Form, ImageGallery, type ImageGalleryItem } from '@library/design';
import { FileServiceInterface } from '@library/domain';
import type { IFormData } from '../../form.schema';

export const ImageField: React.FC = () => {
  const files = useDependency(FileServiceInterface);
  const { control } = RHF.useFormContext<IFormData>();
  const {
    field,
    fieldState: { error },
  } = RHF.useController({ control, name: 'images' });
  const items: ImageGalleryItem[] = field.value.map((image, index) => ({
    id: image.imageUuid ?? `new-${index}`,
    src: image.imageUuid ? files.getPublicImageUrl(image.path!, image.source!) : undefined,
    file: image.file,
    fileName: image.file?.name ?? ('fileName' in image ? String(image.fileName) : undefined),
  }));

  return (
    <Form.Fields>
      <Form.Fields.Field>
        <Field>
          <Field.Label>
            <Label label="Изображение" />
          </Field.Label>
          <Field.Content>
            <ImageGallery
              items={items}
              disabled={field.disabled}
              multiple={false}
              onSelect={(selected) => {
                if (selected[0]) field.onChange([{ file: selected[0] }]);
              }}
              onRemove={(id) =>
                field.onChange(field.value.filter((image, index) => (image.imageUuid ?? `new-${index}`) !== id))
              }
            />
          </Field.Content>
          {error?.message ? (
            <Field.Caption>
              <Caption state="destructive" caption={error.message} />
            </Field.Caption>
          ) : null}
        </Field>
      </Form.Fields.Field>
    </Form.Fields>
  );
};
