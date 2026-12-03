import React from 'react';
import {Transaction} from '../../types/transaction.types';
import {formatInr} from '../../utils/currency';
import {Category} from '../../types/category.types';
import {STRINGS} from '../../i18n/en';
import {PAYMENT_APP_LABELS} from '../../constants/paymentApps';
import {Body, CategoryDot, Meta, Row, Title, TypeText} from './styles';

type Props = {
  item: Transaction;
  category?: Category;
};

const TransactionRow = ({item, category}: Props) => {
  const isDebit = item.type === 'debit';
  const appLabel = PAYMENT_APP_LABELS[item.paymentApp] ?? item.paymentApp;

  return (
    <Row>
      <CategoryDot color={category?.color} />
      <Body>
        <Title>{item.merchant}</Title>
        <Meta>
          {category?.name ?? STRINGS.COMMON_CASH} · {appLabel}
        </Meta>
      </Body>
      <TypeText isDebit={isDebit}>
        {isDebit ? '-' : '+'}
        {formatInr(item.amountPaise)}
      </TypeText>
    </Row>
  );
};

export default TransactionRow;