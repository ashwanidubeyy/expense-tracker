import styled from 'styled-components/native';
import {COLORS} from '../../theme/colors';
import {SPACING} from '../../theme/spacing';
import {TYPOGRAPHY} from '../../theme/typography';

export const Header = styled.View`
  margin-bottom: ${SPACING.MD}px;
`;

export const Title = styled.Text`
  font-size: ${TYPOGRAPHY.TITLE}px;
  font-weight: 700;
  color: ${COLORS.TEXT_PRIMARY};
`;

export const OfflineBanner = styled.View`
  margin-top: ${SPACING.SM}px;
  padding: ${SPACING.SM}px ${SPACING.MD}px;
  background-color: ${COLORS.CREDIT}22;
  border-radius: ${SPACING.SM}px;
`;

export const OfflineText = styled.Text`
  font-size: ${TYPOGRAPHY.CAPTION}px;
  color: ${COLORS.TEXT_PRIMARY};
`;

export const SectionTitle = styled.Text`
  font-size: ${TYPOGRAPHY.HEADING}px;
  font-weight: 600;
  color: ${COLORS.TEXT_PRIMARY};
  margin: ${SPACING.MD}px 0 ${SPACING.SM}px;
`;

export const StatRow = styled.View`
  flex-direction: row;
  gap: ${SPACING.SM}px;
`;

export const StatBlock = styled.View`
  flex: 1;
  background-color: ${COLORS.SURFACE};
  border-radius: ${SPACING.SM}px;
  padding: ${SPACING.MD}px;
  border-width: 1px;
  border-color: ${COLORS.BORDER};
`;

export const StatLabel = styled.Text`
  font-size: ${TYPOGRAPHY.CAPTION}px;
  color: ${COLORS.TEXT_SECONDARY};
`;

export const StatValue = styled.Text<{colorType: 'debit' | 'credit' | 'net'}>`
  font-size: ${TYPOGRAPHY.BODY}px;
  font-weight: 700;
  margin-top: ${SPACING.XS}px;
  color: ${(props: {colorType: 'debit' | 'credit' | 'net'}) => {
    if (props.colorType === 'debit') {
      return COLORS.DEBIT;
    }
    if (props.colorType === 'credit') {
      return COLORS.CREDIT;
    }
    return COLORS.TEXT_PRIMARY;
  }};
`;

export const ChartCard = styled.View`
  background-color: ${COLORS.SURFACE};
  border-radius: ${SPACING.SM}px;
  padding: ${SPACING.MD}px;
  align-items: center;
  border-width: 1px;
  border-color: ${COLORS.BORDER};
`;

export const ActionsRow = styled.View`
  flex-direction: row;
  gap: ${SPACING.SM}px;
  margin-bottom: ${SPACING.MD}px;
`;

export const ActionButton = styled.View<{variant?: 'secondary'}>`
  background-color: ${(props: {variant?: 'secondary'}) =>
    props.variant === 'secondary' ? COLORS.SURFACE : COLORS.PRIMARY};
  padding: ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
  border-width: ${(props: {variant?: 'secondary'}) =>
    props.variant === 'secondary' ? 1 : 0}px;
  border-color: ${COLORS.BORDER};
`;

export const ActionLabel = styled.Text<{onPrimary?: boolean}>`
  color: ${(props: {onPrimary?: boolean}) =>
    props.onPrimary ? COLORS.SURFACE : COLORS.TEXT_PRIMARY};
  font-weight: 600;
`;