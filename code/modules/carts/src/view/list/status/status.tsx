import React from 'react';

import { Badge, ToolTip } from '@sellgar/kit';
import { InformationLineIcon } from '@sellgar/kit/icons';
import { dateFormat, statusColorFormat, timeFormat } from '@utils/format';
import type { CartSummaryEntity } from '@library/domain';

interface IProps {
  cart: CartSummaryEntity;
}

export const Status: React.FC<IProps> = (props) => {
  const closed = props.cart.closedAt !== null;
  const expiresAt = props.cart.owner?.kind === 'guest' ? props.cart.owner.expiresAt : null;
  const date = closed ? props.cart.closedAt : expiresAt;
  const dateLabel = closed ? 'Корзина закрыта' : 'Ожидаемое закрытие';

  return (
    <Badge
      size="sm"
      color={statusColorFormat(closed ? 'closed' : 'active')}
      label={closed ? 'Закрыта' : 'Активна'}
      tailIcon={
        date ? (
          <ToolTip>
            <ToolTip.Trigger tabIndex={0} aria-label={dateLabel} onClick={(event) => event.stopPropagation()}>
              <InformationLineIcon />
            </ToolTip.Trigger>
            <ToolTip.Content>
              <ToolTip.Content.Label>{dateLabel}</ToolTip.Content.Label>
              <ToolTip.Content.Caption>
                <time dateTime={date}>
                  {dateFormat(date)} {timeFormat(date)}
                </time>
              </ToolTip.Content.Caption>
              {!closed ? (
                <ToolTip.Content.Caption>Срок продлевается при активности гостя.</ToolTip.Content.Caption>
              ) : null}
            </ToolTip.Content>
          </ToolTip>
        ) : undefined
      }
    />
  );
};
