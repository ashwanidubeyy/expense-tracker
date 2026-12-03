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

export const PrimaryBtn = styled.View`
  background-color: ${COLORS.PRIMARY};
  padding: ${SPACING.SM}px ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
`;

export const PrimaryLabel = styled.Text`
  color: ${COLORS.SURFACE};
  font-weight: 600;
`;

export const SecondaryBtn = styled.View`
  background-color: ${COLORS.SURFACE};
  padding: ${SPACING.SM}px ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
  border-width: 1px;
  border-color: ${COLORS.BORDER};
`;

export const SecondaryLabel = styled.Text`
  color: ${COLORS.TEXT_PRIMARY};
`;