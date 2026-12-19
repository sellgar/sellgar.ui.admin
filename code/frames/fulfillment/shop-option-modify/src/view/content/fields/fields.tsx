import React from 'react';

import { NameField } from './name-field';
import { SortOrderField } from './sort-order-field';
import { MethodState } from './method-state';
import { EnabledField } from './enabled-field';

import s from './default.module.css';

export const Fields: React.FC = () => {
  return (
    <div className={s.wrapper}>
      <MethodState />
      <NameField />
      <SortOrderField />
      <EnabledField />
    </div>
  );
};
