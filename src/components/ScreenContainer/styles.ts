import styled from 'styled-components/native';
import {COLORS} from '../../theme/colors';
import {SPACING} from '../../theme/spacing';

export const Container = styled.SafeAreaView`
  flex: 1;
  background-color: ${COLORS.BACKGROUND};
`;

export const Content = styled.View`
  flex: 1;
  padding: ${SPACING.MD}px;
`;