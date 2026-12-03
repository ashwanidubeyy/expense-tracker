import styled from 'styled-components/native';
import {COLORS} from '../../theme/colors';
import {SPACING} from '../../theme/spacing';
import {TYPOGRAPHY} from '../../theme/typography';

export const Title = styled.Text`
  font-size: ${TYPOGRAPHY.TITLE}px;
  font-weight: 700;
  color: ${COLORS.TEXT_PRIMARY};
  margin-bottom: ${SPACING.MD}px;
`;

export const ChartWrap = styled.View`
  background-color: ${COLORS.SURFACE};
  padding: ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
  align-items: center;
`;