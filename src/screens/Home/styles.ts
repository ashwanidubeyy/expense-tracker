import styled from 'styled-components/native';
import {COLORS} from '../../theme/colors';
import {SPACING} from '../../theme/spacing';
import {TYPOGRAPHY} from '../../theme/typography';

export const Header = styled.View`
  margin-bottom: ${SPACING.MD}px;
`;

export const HeaderRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${SPACING.SM}px;
  margin-bottom: ${SPACING.SM}px;
`;

export const Title = styled.Text`
  font-size: ${TYPOGRAPHY.TITLE}px;
  font-weight: 700;
  color: ${COLORS.TEXT_PRIMARY};
`;

export const OfflineBanner = styled.View`
  padding: ${SPACING.SM}px ${SPACING.MD}px;
  background-color: ${COLORS.OFFLINE_BADGE};
  border-radius: 10px;
  border-width: 1px;
  border-color: ${COLORS.CREDIT}33;
`;

export const OfflineText = styled.Text`
  font-size: ${TYPOGRAPHY.CAPTION}px;
  color: ${COLORS.OFFLINE_TEXT};
  font-weight: 600;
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
  border-radius: 12px;
  padding: ${SPACING.MD}px;
  border-width: 1px;
  border-color: ${COLORS.BORDER};
  elevation: 2;
  shadow-color: ${COLORS.SHADOW};
  shadow-opacity: 1;
  shadow-radius: 8px;
  shadow-offset: 0px 2px;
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
  border-radius: 12px;
  padding: ${SPACING.MD}px;
  align-items: center;
  border-width: 1px;
  border-color: ${COLORS.BORDER};
  margin-bottom: ${SPACING.SM}px;
`;

export const ChartWrap = styled.View`
  pointer-events: none;
`;

export const ActionsRow = styled.View`
  flex-direction: row;
  gap: ${SPACING.SM}px;
  margin-bottom: ${SPACING.MD}px;
`;

export const ActionCol = styled.View`
  flex: 1;
`;