import React, {useMemo, useState} from 'react';
import {Pressable} from 'react-native';
import Share from 'react-native-share';
import DatePicker from 'react-native-date-picker';
import ScreenContainer from '../../components/ScreenContainer';
import PrimaryButton from '../../components/PrimaryButton';
import {STRINGS} from '../../i18n/en';
import {exportPassbook, normalizeRangeEnd} from '../../services/export.service';
import {listTransactions} from '../../services/transaction.service';
import {showAlert} from '../../utils/feedback';
import {FieldLabel, Meta, PickerBtn, PickerLabel, Title} from './styles';

const Export = () => {
  const now = Date.now();
  const [from, setFrom] = useState(now - 30 * 24 * 60 * 60 * 1000);
  const [to, setTo] = useState(now);
  const [openFrom, setOpenFrom] = useState(false);
  const [openTo, setOpenTo] = useState(false);
  const [busy, setBusy] = useState(false);

  const count = useMemo(() => {
    return listTransactions({from, to: normalizeRangeEnd(to)}).length;
  }, [from, to]);

  const handleExport = () => {
    if (busy) {
      return;
    }
    if (count === 0) {
      showAlert(STRINGS.EXPORT_TITLE, STRINGS.EXPORT_EMPTY);
      return;
    }
    setBusy(true);
    exportPassbook(from, to)
      .then((result: {csv: string; fileUrl?: string; rowCount: number}) => {
        return Share.open({
          title: STRINGS.SHARE_EXPORT,
          message: result.csv,
          url: result.fileUrl,
          type: 'text/csv',
          failOnCancel: false,
          subject: STRINGS.SHARE_EXPORT,
        }).then(() => {
          showAlert(STRINGS.EXPORT_TITLE, STRINGS.EXPORT_SUCCESS);
        });
      })
      .catch(() => {
        showAlert(STRINGS.EXPORT_TITLE, STRINGS.EXPORT_FAILED);
      })
      .finally(() => {
        setBusy(false);
      });
  };

  return (
    <ScreenContainer>
      <Title>{STRINGS.EXPORT_TITLE}</Title>
      <FieldLabel>{STRINGS.EXPORT_FROM}</FieldLabel>
      <Pressable onPress={() => setOpenFrom(true)}>
        <PickerBtn>
          <PickerLabel>{new Date(from).toLocaleDateString('en-IN')}</PickerLabel>
        </PickerBtn>
      </Pressable>
      <FieldLabel>{STRINGS.EXPORT_TO}</FieldLabel>
      <Pressable onPress={() => setOpenTo(true)}>
        <PickerBtn>
          <PickerLabel>{new Date(to).toLocaleDateString('en-IN')}</PickerLabel>
        </PickerBtn>
      </Pressable>
      <Meta>
        {STRINGS.EXPORT_ROWS}: {count}
      </Meta>
      <PrimaryButton
        label={STRINGS.EXPORT_BUTTON}
        onPress={handleExport}
        disabled={busy}
      />
      <DatePicker
        modal
        open={openFrom}
        date={new Date(from)}
        mode="date"
        onConfirm={(date: Date) => {
          setOpenFrom(false);
          setFrom(date.getTime());
        }}
        onCancel={() => setOpenFrom(false)}
      />
      <DatePicker
        modal
        open={openTo}
        date={new Date(to)}
        mode="date"
        onConfirm={(date: Date) => {
          setOpenTo(false);
          setTo(date.getTime());
        }}
        onCancel={() => setOpenTo(false)}
      />
    </ScreenContainer>
  );
};

export default Export;