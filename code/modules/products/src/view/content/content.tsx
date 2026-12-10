import React from 'react';

import { List } from './list';

import s from './default.module.css';

export const Content: React.FC = () => {
  return (
    <div className={s.wrapper}>
      <List />
    </div>
  );
};
