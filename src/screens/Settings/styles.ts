import styled from 'styled-components/native';
import {COLORS} from '../../theme/colors';
import {SPACING} from '../../theme/spacing';
import {TYPOGRAPHY} from '../../theme/typography';

export const Title = styled.Text`
  font-size: ${TYPOGRAPHY.TITLE}px;
  font-weight: 700;
  color: ${COLORS.TEXT_PRIMARY};
  margin: ${SPACING.MD}px 0 ${SPACING.SM}px;
`;

export const Body = styled.Text`
  font-size: ${TYPOGRAPHY.BODY}px;
  color: ${COLORS.TEXT_SECONDARY};
  line-height: ${TYPOGRAPHY.BODY * 1.4}px;
`;

export const Row = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${SPACING.MD}px;
  background-color: ${COLORS.SURFACE};
  padding: ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
  border-width: 1px;
  border-color: ${COLORS.BORDER};
`;

export const RowLabel = styled.Text`
  flex: 1;
  font-size: ${TYPOGRAPHY.BODY}px;
  color: ${COLORS.TEXT_PRIMARY};
  margin-right: ${SPACING.SM}px;
`;

export const LinkCard = styled.View`
  background-color: ${COLORS.SURFACE};
  padding: ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
  margin-bottom: ${SPACING.SM}px;
  border-width: 1px;
  border-color: ${COLORS.BORDER};
`;

export const LinkLabel = styled.Text`
  font-size: ${TYPOGRAPHY.BODY}px;
  font-weight: 600;
  color: ${COLORS.PRIMARY};
`;