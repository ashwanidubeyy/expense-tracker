import styled from 'styled-components/native';
import {COLORS} from '../../theme/colors';
import {SPACING} from '../../theme/spacing';
import {TYPOGRAPHY} from '../../theme/typography';

export const LogoWrap = styled.View`
  align-items: center;
  margin-bottom: ${SPACING.LG}px;
`;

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
