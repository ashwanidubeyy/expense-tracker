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

export const EmptyText = styled.Text`
  color: ${COLORS.TEXT_SECONDARY};
  font-size: ${TYPOGRAPHY.BODY}px;
`;

export const Card = styled.View`
  background-color: ${COLORS.SURFACE};
  border-radius: ${SPACING.SM}px;
  padding: ${SPACING.MD}px;
  margin-bottom: ${SPACING.SM}px;
  border-width: 1px;
  border-color: ${COLORS.BORDER};
`;

export const Merchant = styled.Text`
  font-size: ${TYPOGRAPHY.BODY}px;
  font-weight: 600;
  color: ${COLORS.TEXT_PRIMARY};
`;

export const Meta = styled.Text`
  font-size: ${TYPOGRAPHY.CAPTION}px;
  color: ${COLORS.TEXT_SECONDARY};
  margin-top: ${SPACING.XS}px;
`;

export const Actions = styled.View`
  flex-direction: row;
  margin-top: ${SPACING.MD}px;
  gap: ${SPACING.SM}px;
`;

export const ActionHalf = styled.View`
  flex: 1;
`;

export const ListWrap = styled.View`
  flex: 1;
`;