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

export const Input = styled.TextInput`
  min-height: 140px;
  background-color: ${COLORS.SURFACE};
  border-width: 1px;
  border-color: ${COLORS.BORDER};
  border-radius: ${SPACING.SM}px;
  padding: ${SPACING.MD}px;
  text-align-vertical: top;
`;

export const ParseBtn = styled.View`
  margin-top: ${SPACING.MD}px;
  background-color: ${COLORS.PRIMARY};
  padding: ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
  align-items: center;
`;

export const ParseLabel = styled.Text`
  color: ${COLORS.SURFACE};
  font-weight: 700;
  font-size: ${TYPOGRAPHY.BODY}px;
`;