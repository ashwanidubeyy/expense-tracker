import React, {useEffect, useMemo} from 'react';
import {FlatList, TouchableOpacity} from 'react-native';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {PieChart} from 'react-native-gifted-charts';
import ScreenContainer from '../../components/ScreenContainer';
import TransactionRow from '../../components/TransactionRow';
import {STRINGS} from '../../i18n/en';
import {useLedgerRefresh} from '../../hooks/useLedgerRefresh';
import {RootState} from '../../store';
import {RootStackParamList} from '../../navigation/types';
import {getMonthSummary, getCategoryTotals} from '../../services/transaction.service';
import {formatInr} from '../../utils/currency';
import {Category} from '../../types/category.types';
import {Transaction} from '../../types/transaction.types';
import {
  ActionsRow,
  ActionButton,
  ActionLabel,
  ChartCard,
  Header,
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
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {transactions, categories, refreshKey} = useSelector(
    (state: RootState) => state.ledger,
  );

  useEffect(() => {
    refresh();
  }, [refresh, refreshKey]);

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
    [monthRange, refreshKey],
  );

  const pieData = useMemo(() => {
    const totals = getCategoryTotals(monthRange.start, monthRange.end);
    return Object.keys(totals).map((categoryId: string) => ({
      value: totals[categoryId] / 100,
      color: categoryMap[categoryId]?.color ?? '#94A3B8',
      text: categoryMap[categoryId]?.name ?? 'Other',
    }));
  }, [monthRange, categoryMap, refreshKey]);

  const recent = transactions.slice(0, 8);

  const handleAdd = () => {
    navigation.navigate('Add');
  };

  const handleExport = () => {
    navigation.navigate('Export');
  };

  const renderItem = ({item}: {item: Transaction}) => (
    <TransactionRow item={item} category={categoryMap[item.categoryId]} />
  );

  return (
    <ScreenContainer>
      <Header>
        <Title>{STRINGS.APP_NAME}</Title>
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
          <PieChart data={pieData} donut radius={90} innerRadius={50} />
        </ChartCard>
      ) : null}
      <ActionsRow>
        <TouchableOpacity onPress={handleAdd}>
          <ActionButton>
            <ActionLabel onPrimary>{STRINGS.MENU_ADD}</ActionLabel>
          </ActionButton>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleExport}>
          <ActionButton variant="secondary">
            <ActionLabel>{STRINGS.MENU_EXPORT}</ActionLabel>
          </ActionButton>
        </TouchableOpacity>
      </ActionsRow>
      <SectionTitle>{STRINGS.HOME_RECENT}</SectionTitle>
      <FlatList
        data={recent}
        keyExtractor={(item: Transaction) => item.id}
        renderItem={renderItem}
        scrollEnabled={false}
      />
    </ScreenContainer>
  );
};

export default Home;