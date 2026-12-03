import React, {useState} from 'react';
import {Pressable} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import ScreenContainer from '../../components/ScreenContainer';
import PrimaryButton from '../../components/PrimaryButton';
import {STRINGS} from '../../i18n/en';
import {useLedgerRefresh} from '../../hooks/useLedgerRefresh';
import {insertTransaction} from '../../services/transaction.service';
import {PaymentAppId, TransactionType} from '../../types/transaction.types';
import {parseAmountInput} from '../../utils/currency';
import {suggestCategoryId} from '../../utils/categoryRules';
import {showAlert} from '../../utils/feedback';
import {
  Field,
  FieldLabel,
  Input,
  Title,
  TypeChip,
  TypeChipLabel,
  TypeRow,
} from './styles';

const Add = () => {
  const navigation = useNavigation();
  const refresh = useLedgerRefresh();
  const [type, setType] = useState<TransactionType>('debit');
  const [amount, setAmount] = useState('');
  const [merchant, setMerchant] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    if (saving) {
      return;
    }
    const amountPaise = parseAmountInput(amount);
    if (amountPaise === null || !merchant.trim()) {
      showAlert(STRINGS.ADD_VALIDATION_TITLE, STRINGS.ADD_VALIDATION_BODY);
      return;
    }
    setSaving(true);
    const categoryId = suggestCategoryId(merchant);
    const paymentApp: PaymentAppId =
      merchant.toLowerCase() === 'cash' ? 'cash' : 'other';
    const created = insertTransaction({
      type,
      amountPaise,
      timestamp: Date.now(),
      merchant: merchant.trim(),
      categoryId,
      source: 'manual',
      paymentApp,
      notes: notes.trim(),
    });
    if (!created) {
      showAlert(STRINGS.ADD_VALIDATION_TITLE, STRINGS.ADD_DUPLICATE);
      setSaving(false);
      return;
    }
    refresh();
    showAlert(STRINGS.ADD_TITLE, STRINGS.ADD_SUCCESS);
    setSaving(false);
    navigation.goBack();
  };

  return (
    <ScreenContainer>
      <Title>{STRINGS.ADD_TITLE}</Title>
      <TypeRow>
        <Pressable onPress={() => setType('debit')}>
          <TypeChip active={type === 'debit'}>
            <TypeChipLabel active={type === 'debit'}>
              {STRINGS.ADD_TYPE_DEBIT}
            </TypeChipLabel>
          </TypeChip>
        </Pressable>
        <Pressable onPress={() => setType('credit')}>
          <TypeChip active={type === 'credit'}>
            <TypeChipLabel active={type === 'credit'}>
              {STRINGS.ADD_TYPE_CREDIT}
            </TypeChipLabel>
          </TypeChip>
        </Pressable>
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
      <PrimaryButton
        label={STRINGS.ADD_SAVE}
        onPress={handleSave}
        disabled={saving}
      />
    </ScreenContainer>
  );
};

export default Add;