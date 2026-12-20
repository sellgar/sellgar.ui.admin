import React from 'react';

import { AddressField } from './address-field';
import s from './default.module.css';
import { InstructionsField } from './instructions-field';
import { NameField } from './name-field';

export const Fields: React.FC = () => {
  return (
    <div className={s.wrapper}>
      <NameField />
      <AddressField />
      <InstructionsField />
    </div>
  );
};
