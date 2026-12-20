import React from 'react';

import { Methods } from './methods';
import { Points } from './points';

import s from './default.module.css';

export const Content: React.FC = () => (
  <div className={s.wrapper}>
    <Methods />
    <Points />
  </div>
);
