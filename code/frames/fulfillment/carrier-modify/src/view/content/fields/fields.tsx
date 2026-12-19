import React from 'react';

import { CodeField } from './code-field';
import { NameField } from './name-field';
import { EnabledField } from './enabled-field';

import s from './default.module.css';

export const Fields: React.FC = () => {
  return (
    <div className={s.wrapper}>
      <CodeField />
      <NameField />
      <EnabledField />
    </div>
  );
};
