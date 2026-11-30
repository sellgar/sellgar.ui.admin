import React from 'react';

import type { CartEntity } from '@library/domain';

import { Items } from './items';
import { Total } from './total';

import s from './default.module.css';

interface IProps {
  cart: CartEntity;
}

export const Content: React.FC<IProps> = (props) => (
  <section className={s.wrapper} aria-label="Товары и сумма корзины">
    <Total cart={props.cart} />
    <Items items={props.cart.items} currencyCode={props.cart.currencyCode} />
  </section>
);
