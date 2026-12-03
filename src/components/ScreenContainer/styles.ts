import styled from 'styled-components/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS} from '../../theme/colors';
import {SPACING} from '../../theme/spacing';

export const Container = styled(SafeAreaView)`
  flex: 1;
  background-color: ${COLORS.BACKGROUND};
`;

export const Scroll = styled.ScrollView.attrs({
  keyboardShouldPersistTaps: 'always',
  nestedScrollEnabled: true,
  showsVerticalScrollIndicator: false,
})`
  flex: 1;
`;

export const Content = styled.View`
  padding: ${SPACING.MD}px;
  padding-bottom: ${SPACING.XL}px;
`;

export const FlexContent = styled(Content)`
  flex: 1;
`;