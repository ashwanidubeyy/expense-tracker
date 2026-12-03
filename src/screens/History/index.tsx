import React, {useCallback, useMemo} from 'react';
import {SectionList} from 'react-native';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import TransactionRow from '../../components/TransactionRow';
import ScreenContainer from '../../components/ScreenContainer';
import {STRINGS} from '../../i18n/en';
import {useLedgerRefresh} from '../../hooks/useLedgerRefresh';
import {RootState} from '../../store';
import {formatInr} from '../../utils/currency';
import {Category} from '../../types/category.types';
import {Transaction} from '../../types/transaction.types';
import {DayHeader, DayTotal, EmptyText, ListWrap, Title} from './styles';

type Section = {title: string; dayTotal: number; data: Transaction[]};

const History = () => {
  const refresh = useLedgerRefresh();
  const {transactions, categories} = useSelector(
    (state: RootState) => state.ledger,
  );

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  const categoryMap = useMemo(() => {
    const map: Record<string, Category> = {};
    categories.forEach((cat: Category) => {
      map[cat.id] = cat;
    });
    return map;
  }, [categories]);

  const sections: Section[] = useMemo(() => {
    const byDay: Record<string, Transaction[]> = {};
    transactions.forEach((tx: Transaction) => {
      const key = new Date(tx.timestamp).toLocaleDateString('en-IN');
      if (!byDay[key]) {
        byDay[key] = [];
      }
      byDay[key].push(tx);
    });
    return Object.keys(byDay).map((title: string) => {
      const data = byDay[title];
      const dayTotal = data
        .filter((item: Transaction) => item.type === 'debit')
        .reduce((sum: number, item: Transaction) => sum + item.amountPaise, 0);
      return {title, dayTotal, data};
    });
  }, [transactions]);

  const renderItem = ({item}: {item: Transaction}) => (
    <TransactionRow item={item} category={categoryMap[item.categoryId]} />
  );

  return (
    <ScreenContainer scroll={false}>
      <Title>{STRINGS.TABS_HISTORY}</Title>
      {sections.length === 0 ? (
        <EmptyText>{STRINGS.HISTORY_EMPTY}</EmptyText>
      ) : (
        <ListWrap>
          <SectionList
            sections={sections}
            keyExtractor={(item: Transaction) => item.id}
            renderItem={renderItem}
            renderSectionHeader={({section}: {section: Section}) => (
              <DayHeader>
                <DayTotal>
                  {section.title} · {STRINGS.HISTORY_DAY_TOTAL}{' '}
                  {formatInr(section.dayTotal)}
                </DayTotal>
              </DayHeader>
            )}
          />
        </ListWrap>
      )}
    </ScreenContainer>
  );
};

export default History;