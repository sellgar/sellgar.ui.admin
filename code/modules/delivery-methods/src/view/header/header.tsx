import React from 'react';

import { Title } from './title';
import { Actions } from './actions';

import s from './default.module.css';

export const Header: React.FC = () => {
  return (
    <div className={s.wrapper}>
      <div className={s.title}>
        <Title />
      </div>
      <div className={s.actions}>
        <Actions />
      </div>
    </div>
  );
};
