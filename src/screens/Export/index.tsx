import React, {useMemo, useState} from 'react';
import {TouchableOpacity} from 'react-native';
import Share from 'react-native-share';
import DatePicker from 'react-native-date-picker';
import ScreenContainer from '../../components/ScreenContainer';
import {STRINGS} from '../../i18n/en';
import {listTransactions} from '../../services/transaction.service';
import {writeCsvToCache} from '../../services/export.service';
import {FieldLabel, Meta, PickerBtn, PickerLabel, SaveBtn, SaveLabel, Title} from './styles';

const Export = () => {
  const now = Date.now();
  const [from, setFrom] = useState(now - 30 * 24 * 60 * 60 * 1000);
  const [to, setTo] = useState(now);
  const [openFrom, setOpenFrom] = useState(false);
  const [openTo, setOpenTo] = useState(false);

  const count = useMemo(
    () => listTransactions({from, to}).length,
    [from, to],
  );

  const handleExport = () => {
    writeCsvToCache(from, to)
      .then((path: string) => {
        Share.open({
          url: `file://${path}`,
          type: 'text/csv',
          title: STRINGS.SHARE_EXPORT,
        }).catch(() => undefined);
      })
      .catch(() => undefined);
  };

  return (
    <ScreenContainer>
      <Title>{STRINGS.EXPORT_TITLE}</Title>
      <FieldLabel>{STRINGS.EXPORT_FROM}</FieldLabel>
      <TouchableOpacity onPress={() => setOpenFrom(true)}>
        <PickerBtn>
          <PickerLabel>{new Date(from).toLocaleDateString('en-IN')}</PickerLabel>
        </PickerBtn>
      </TouchableOpacity>
      <FieldLabel>{STRINGS.EXPORT_TO}</FieldLabel>
      <TouchableOpacity onPress={() => setOpenTo(true)}>
        <PickerBtn>
          <PickerLabel>{new Date(to).toLocaleDateString('en-IN')}</PickerLabel>
        </PickerBtn>
      </TouchableOpacity>
      <Meta>
        {STRINGS.EXPORT_ROWS}: {count}
      </Meta>
      <TouchableOpacity onPress={handleExport}>
        <SaveBtn>
          <SaveLabel>{STRINGS.EXPORT_BUTTON}</SaveLabel>
        </SaveBtn>
      </TouchableOpacity>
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