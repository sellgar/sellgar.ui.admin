import React from 'react';

import { NameField } from './name-field';
import { AddressField } from './address-field';
import { InstructionsField } from './instructions-field';
import { EnabledField } from './enabled-field';

import s from './default.module.css';

export const Fields: React.FC = () => {
  return (
    <div className={s.wrapper}>
      <NameField />
      <AddressField />
      <InstructionsField />
      <EnabledField />
    </div>
  );
};
