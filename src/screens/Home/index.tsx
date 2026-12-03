import React, {useCallback, useMemo} from 'react';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import {PieChart} from 'react-native-gifted-charts';
import AppLogo from '../../assets/AppLogo';
import ScreenContainer from '../../components/ScreenContainer';
import PrimaryButton from '../../components/PrimaryButton';
import TransactionRow from '../../components/TransactionRow';
import {STRINGS} from '../../i18n/en';
import {useLedgerRefresh} from '../../hooks/useLedgerRefresh';
import {useStackNavigation} from '../../hooks/useStackNavigation';
import {RootState} from '../../store';
import {getMonthSummary, getCategoryTotals} from '../../services/transaction.service';
import {formatInr} from '../../utils/currency';
import {Category} from '../../types/category.types';
import {Transaction} from '../../types/transaction.types';
import {
  ActionCol,
  ActionsRow,
  ChartCard,
  ChartWrap,
  Header,
  HeaderRow,
  OfflineBanner,
  OfflineText,
  SectionTitle,
  StatBlock,
  StatLabel,
  StatRow,
  StatValue,
  Title,
} from './styles';

const Home = () => {
  const refresh = useLedgerRefresh();
  const {navigate} = useStackNavigation();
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

  const monthRange = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59).getTime();
    return {start, end};
  }, []);

  const summary = useMemo(
    () => getMonthSummary(monthRange.start, monthRange.end),
    [monthRange, transactions],
  );

  const pieData = useMemo(() => {
    const totals = getCategoryTotals(monthRange.start, monthRange.end);
    return Object.keys(totals).map((categoryId: string) => ({
      value: totals[categoryId] / 100,
      color: categoryMap[categoryId]?.color ?? '#94A3B8',
      text: categoryMap[categoryId]?.name ?? 'Other',
    }));
  }, [monthRange, categoryMap, transactions]);

  const recent = transactions.slice(0, 8);

  return (
    <ScreenContainer>
      <Header>
        <HeaderRow>
          <AppLogo size={44} />
          <Title>{STRINGS.APP_NAME}</Title>
        </HeaderRow>
        <OfflineBanner>
          <OfflineText>{STRINGS.HOME_OFFLINE}</OfflineText>
        </OfflineBanner>
      </Header>
      <SectionTitle>{STRINGS.HOME_THIS_MONTH}</SectionTitle>
      <StatRow>
        <StatBlock>
          <StatLabel>{STRINGS.HOME_TOTAL_DEBIT}</StatLabel>
          <StatValue colorType="debit">{formatInr(summary.debitPaise)}</StatValue>
        </StatBlock>
        <StatBlock>
          <StatLabel>{STRINGS.HOME_TOTAL_CREDIT}</StatLabel>
          <StatValue colorType="credit">{formatInr(summary.creditPaise)}</StatValue>
        </StatBlock>
        <StatBlock>
          <StatLabel>{STRINGS.HOME_NET}</StatLabel>
          <StatValue colorType="net">{formatInr(summary.netPaise)}</StatValue>
        </StatBlock>
      </StatRow>
      {pieData.length > 0 ? (
        <ChartCard>
          <SectionTitle>{STRINGS.HOME_BY_CATEGORY}</SectionTitle>
          <ChartWrap pointerEvents="none">
            <PieChart data={pieData} donut radius={72} innerRadius={42} />
          </ChartWrap>
        </ChartCard>
      ) : null}
      <ActionsRow>
        <ActionCol>
          <PrimaryButton
            label={STRINGS.MENU_ADD}
            onPress={() => navigate('Add')}
          />
        </ActionCol>
        <ActionCol>
          <PrimaryButton
            variant="secondary"
            label={STRINGS.MENU_EXPORT}
            onPress={() => navigate('Export')}
          />
        </ActionCol>
      </ActionsRow>
      <SectionTitle>{STRINGS.HOME_RECENT}</SectionTitle>
      {recent.map((item: Transaction) => (
        <TransactionRow
          key={item.id}
          item={item}
          category={categoryMap[item.categoryId]}
        />
      ))}
    </ScreenContainer>
  );
};

export default Home;