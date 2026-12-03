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

export const DayHeader = styled.View`
  padding: ${SPACING.SM}px 0;
  background-color: ${COLORS.BACKGROUND};
`;

export const DayTotal = styled.Text`
  font-size: ${TYPOGRAPHY.CAPTION}px;
  font-weight: 600;
  color: ${COLORS.TEXT_SECONDARY};
`;

export const EmptyText = styled.Text`
  font-size: ${TYPOGRAPHY.BODY}px;
  color: ${COLORS.TEXT_SECONDARY};
`;

export const ListWrap = styled.View`
  flex: 1;
`;