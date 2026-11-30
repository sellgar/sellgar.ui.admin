import React from 'react';

import { useLoaderData } from '@sellgar/app/react';

import { CartReviewControllerInterface } from '../classes/controller/cart-review/cart-review-controller.interface';
import { Details } from './details';
import { Content } from './content';
import { Missing } from './missing';
import { Owner } from './owner';

import s from './default.module.css';

export const FrameView: React.FC = () => {
  const cart = useLoaderData(CartReviewControllerInterface);

  if (cart === null) return <Missing />;

  return (
    <div className={s.wrapper}>
      <Details cart={cart} />
      <Owner owner={cart.owner} />
      <Content cart={cart} />
    </div>
  );
};
