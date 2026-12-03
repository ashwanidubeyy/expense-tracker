import React, {useEffect} from 'react';
import {FlatList, TouchableOpacity} from 'react-native';
import {useSelector} from 'react-redux';
import ScreenContainer from '../../components/ScreenContainer';
import {STRINGS} from '../../i18n/en';
import {useLedgerRefresh} from '../../hooks/useLedgerRefresh';
import {approveDraft, dismissDraft} from '../../services/capture.service';
import {RootState} from '../../store';
import {CaptureDraft} from '../../types/transaction.types';
import {formatInr} from '../../utils/currency';
import {
  Actions,
  Card,
  EmptyText,
  Merchant,
  Meta,
  PrimaryBtn,
  PrimaryLabel,
  SecondaryBtn,
  SecondaryLabel,
  Title,
} from './styles';

const Inbox = () => {
  const refresh = useLedgerRefresh();
  const {drafts, refreshKey} = useSelector((state: RootState) => state.ledger);

  useEffect(() => {
    refresh();
  }, [refresh, refreshKey]);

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
        <TouchableOpacity onPress={() => handleApprove(item.id)}>
          <PrimaryBtn>
            <PrimaryLabel>{STRINGS.INBOX_APPROVE}</PrimaryLabel>
          </PrimaryBtn>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDismiss(item.id)}>
          <SecondaryBtn>
            <SecondaryLabel>{STRINGS.INBOX_DISMISS}</SecondaryLabel>
          </SecondaryBtn>
        </TouchableOpacity>
      </Actions>
    </Card>
  );

  return (
    <ScreenContainer>
      <Title>{STRINGS.INBOX_TITLE}</Title>
      {drafts.length === 0 ? (
        <EmptyText>{STRINGS.INBOX_EMPTY}</EmptyText>
      ) : (
        <FlatList
          data={drafts}
          keyExtractor={(item: CaptureDraft) => item.id}
          renderItem={renderItem}
        />
      )}
    </ScreenContainer>
  );
};

export default Inbox;