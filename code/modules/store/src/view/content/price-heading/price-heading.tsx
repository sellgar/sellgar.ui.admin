import { ToolTip } from '@sellgar/kit';

import React from 'react';

export const PriceHeading: React.FC = () => {
  return (
    <ToolTip>
      <ToolTip.Trigger tabIndex={0}>
        <span>Цена</span>
      </ToolTip.Trigger>
      <ToolTip.Content>
        <ToolTip.Content.Label>Сортировка товаров по цене</ToolTip.Content.Label>
        <ToolTip.Content.Caption>
          По возрастанию — по минимальной цене, по убыванию — по максимальной. Товары без цены — в конце.
        </ToolTip.Content.Caption>
      </ToolTip.Content>
    </ToolTip>
  );
};
