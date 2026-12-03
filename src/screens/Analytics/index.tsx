import React, {useMemo} from 'react';
import {useSelector} from 'react-redux';
import {BarChart} from 'react-native-gifted-charts';
import ScreenContainer from '../../components/ScreenContainer';
import {STRINGS} from '../../i18n/en';
import {RootState} from '../../store';
import {getCategoryTotals} from '../../services/transaction.service';
import {Category} from '../../types/category.types';
import {ChartWrap, Title} from './styles';

const Analytics = () => {
  const {categories, refreshKey} = useSelector(
    (state: RootState) => state.ledger,
  );
  const now = Date.now();
  const from = now - 30 * 24 * 60 * 60 * 1000;

  const barData = useMemo(() => {
    const totals = getCategoryTotals(from, now);
    const map: Record<string, Category> = {};
    categories.forEach((cat: Category) => {
      map[cat.id] = cat;
    });
    return Object.keys(totals).map((id: string) => ({
      value: totals[id] / 100,
      label: map[id]?.name?.slice(0, 8) ?? 'Other',
      frontColor: map[id]?.color ?? '#94A3B8',
    }));
  }, [categories, refreshKey, from, now]);

  return (
    <ScreenContainer>
      <Title>{STRINGS.ANALYTICS_TITLE}</Title>
      <ChartWrap>
        {barData.length > 0 ? (
          <BarChart data={barData} barWidth={28} spacing={12} />
        ) : null}
      </ChartWrap>
    </ScreenContainer>
  );
};

export default Analytics;