import React, {useState} from 'react';
import {TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import ScreenContainer from '../../components/ScreenContainer';
import {STRINGS} from '../../i18n/en';
import {useLedgerRefresh} from '../../hooks/useLedgerRefresh';
import {enqueueFromAlert} from '../../services/capture.service';
import {Input, ParseBtn, ParseLabel, Title} from './styles';

const Paste = () => {
  const navigation = useNavigation();
  const refresh = useLedgerRefresh();
  const [text, setText] = useState('');

  const handleParse = () => {
    enqueueFromAlert({text, source: 'paste'});
    refresh();
    navigation.goBack();
  };

  return (
    <ScreenContainer>
      <Title>{STRINGS.PASTE_TITLE}</Title>
      <Input
        multiline
        placeholder={STRINGS.PASTE_HINT}
        value={text}
        onChangeText={setText}
      />
      <TouchableOpacity onPress={handleParse}>
        <ParseBtn>
          <ParseLabel>{STRINGS.PASTE_PARSE}</ParseLabel>
        </ParseBtn>
      </TouchableOpacity>
    </ScreenContainer>
  );
};

export default Paste;