import React, {useState} from 'react';
import {TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import ScreenContainer from '../../components/ScreenContainer';
import {STRINGS} from '../../i18n/en';
import {useLedgerRefresh} from '../../hooks/useLedgerRefresh';
import {insertTransaction} from '../../services/transaction.service';
import {PaymentAppId, TransactionType} from '../../types/transaction.types';
import {parseAmountInput} from '../../utils/currency';
import {suggestCategoryId} from '../../utils/categoryRules';
import {
  Field,
  FieldLabel,
  Input,
  SaveBtn,
  SaveLabel,
  Title,
  TypeRow,
  TypeChip,
  TypeChipLabel,
} from './styles';

const Add = () => {
  const navigation = useNavigation();
  const refresh = useLedgerRefresh();
  const [type, setType] = useState<TransactionType>('debit');
  const [amount, setAmount] = useState('');
  const [merchant, setMerchant] = useState('');
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    const amountPaise = parseAmountInput(amount);
    if (amountPaise === null || !merchant.trim()) {
      return;
    }
    const categoryId = suggestCategoryId(merchant);
    const paymentApp: PaymentAppId =
      merchant.toLowerCase() === 'cash' ? 'cash' : 'other';
    insertTransaction({
      type,
      amountPaise,
      timestamp: Date.now(),
      merchant: merchant.trim(),
      categoryId,
      source: 'manual',
      paymentApp,
      notes: notes.trim(),
    });
    refresh();
    navigation.goBack();
  };

  return (
    <ScreenContainer>
      <Title>{STRINGS.ADD_TITLE}</Title>
      <TypeRow>
        <TouchableOpacity onPress={() => setType('debit')}>
          <TypeChip active={type === 'debit'}>
            <TypeChipLabel active={type === 'debit'}>
              {STRINGS.ADD_TYPE_DEBIT}
            </TypeChipLabel>
          </TypeChip>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setType('credit')}>
          <TypeChip active={type === 'credit'}>
            <TypeChipLabel active={type === 'credit'}>
              {STRINGS.ADD_TYPE_CREDIT}
            </TypeChipLabel>
          </TypeChip>
        </TouchableOpacity>
      </TypeRow>
      <Field>
        <FieldLabel>{STRINGS.ADD_AMOUNT}</FieldLabel>
        <Input
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={setAmount}
        />
      </Field>
      <Field>
        <FieldLabel>{STRINGS.ADD_MERCHANT}</FieldLabel>
        <Input value={merchant} onChangeText={setMerchant} />
      </Field>
      <Field>
        <FieldLabel>{STRINGS.ADD_NOTES}</FieldLabel>
        <Input value={notes} onChangeText={setNotes} />
      </Field>
      <TouchableOpacity onPress={handleSave}>
        <SaveBtn>
          <SaveLabel>{STRINGS.ADD_SAVE}</SaveLabel>
        </SaveBtn>
      </TouchableOpacity>
    </ScreenContainer>
  );
};

export default Add;