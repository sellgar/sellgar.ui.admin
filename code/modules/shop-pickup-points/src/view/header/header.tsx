import React from 'react';
import { Title } from './title';
import { Actions } from './actions';
import s from './default.module.css';

export const Header: React.FC = () => (
  <div className={s.wrapper}>
    <Title />
    <Actions />
  </div>
);
