import React from 'react';

import { CarrierInfo } from './carrier-info';
import { EnabledField } from './enabled-field';

import s from './default.module.css';

export const Fields: React.FC = () => {
  return (
    <div className={s.wrapper}>
      <CarrierInfo />
      <EnabledField />
    </div>
  );
};
