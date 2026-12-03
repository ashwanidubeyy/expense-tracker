import React, {useCallback} from 'react';
import {FlatList} from 'react-native';
import {useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import ScreenContainer from '../../components/ScreenContainer';
import PrimaryButton from '../../components/PrimaryButton';
import {STRINGS} from '../../i18n/en';
import {useLedgerRefresh} from '../../hooks/useLedgerRefresh';
import {approveDraft, dismissDraft} from '../../services/capture.service';
import {RootState} from '../../store';
import {CaptureDraft} from '../../types/transaction.types';
import {formatInr} from '../../utils/currency';
import {
  ActionHalf,
  Actions,
  Card,
  EmptyText,
  ListWrap,
  Merchant,
  Meta,
  Title,
} from './styles';

const Inbox = () => {
  const refresh = useLedgerRefresh();
  const {drafts} = useSelector((state: RootState) => state.ledger);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  const handleApprove = (id: string) => {
    approveDraft(id);
    refresh();
  };

  const handleDismiss = (id: string) => {
    dismissDraft(id);
    refresh();
  };

  const renderItem = ({item}: {item: CaptureDraft}) => (
    <Card>
      <Merchant>{item.merchant}</Merchant>
      <Meta>
        {item.type === 'debit' ? '-' : '+'}
        {formatInr(item.amountPaise)} · {Math.round(item.confidence * 100)}%
      </Meta>
      <Actions>
        <ActionHalf>
          <PrimaryButton
            label={STRINGS.INBOX_APPROVE}
            onPress={() => handleApprove(item.id)}
          />
        </ActionHalf>
        <ActionHalf>
          <PrimaryButton
            variant="secondary"
            label={STRINGS.INBOX_DISMISS}
            onPress={() => handleDismiss(item.id)}
          />
        </ActionHalf>
      </Actions>
    </Card>
  );

  return (
    <ScreenContainer scroll={false}>
      <Title>{STRINGS.INBOX_TITLE}</Title>
      {drafts.length === 0 ? (
        <EmptyText>{STRINGS.INBOX_EMPTY}</EmptyText>
      ) : (
        <ListWrap>
          <FlatList
            data={drafts}
            keyExtractor={(item: CaptureDraft) => item.id}
            renderItem={renderItem}
          />
        </ListWrap>
      )}
    </ScreenContainer>
  );
};

export default Inbox;