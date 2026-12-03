import styled from 'styled-components/native';
import {COLORS} from '../../theme/colors';
import {SPACING} from '../../theme/spacing';
import {TYPOGRAPHY} from '../../theme/typography';

export const Title = styled.Text`
  font-size: ${TYPOGRAPHY.TITLE}px;
  font-weight: 700;
  color: ${COLORS.TEXT_PRIMARY};
  margin-bottom: ${SPACING.LG}px;
`;

export const Body = styled.Text`
  font-size: ${TYPOGRAPHY.BODY}px;
  color: ${COLORS.TEXT_SECONDARY};
  margin-bottom: ${SPACING.MD}px;
  line-height: ${TYPOGRAPHY.BODY * 1.45}px;
`;

export const ContinueBtn = styled.View`
  margin-top: ${SPACING.XL}px;
  background-color: ${COLORS.PRIMARY};
  padding: ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
  align-items: center;
`;

export const ContinueLabel = styled.Text`
  color: ${COLORS.SURFACE};
  font-weight: 700;
  font-size: ${TYPOGRAPHY.BODY}px;
`;