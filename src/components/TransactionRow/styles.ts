import styled from 'styled-components/native';
import {COLORS} from '../../theme/colors';
import {SPACING} from '../../theme/spacing';
import {TYPOGRAPHY} from '../../theme/typography';

export const Row = styled.View`
  flex-direction: row;
  align-items: center;
  padding: ${SPACING.MD}px;
  background-color: ${COLORS.SURFACE};
  border-radius: ${SPACING.SM}px;
  margin-bottom: ${SPACING.SM}px;
  border-width: 1px;
  border-color: ${COLORS.BORDER};
`;

export const CategoryDot = styled.View<{color?: string}>`
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background-color: ${(props: {color?: string}) =>
    props.color ?? COLORS.OTHER_CATEGORY};
  margin-right: ${SPACING.MD}px;
`;

export const Body = styled.View`
  flex: 1;
`;

export const Title = styled.Text`
  font-size: ${TYPOGRAPHY.BODY}px;
  color: ${COLORS.TEXT_PRIMARY};
  font-weight: 600;
`;

export const Meta = styled.Text`
  font-size: ${TYPOGRAPHY.CAPTION}px;
  color: ${COLORS.TEXT_SECONDARY};
  margin-top: ${SPACING.XS}px;
`;

export const TypeText = styled.Text<{isDebit: boolean}>`
  font-size: ${TYPOGRAPHY.BODY}px;
  font-weight: 700;
  color: ${(props: {isDebit: boolean}) =>
    props.isDebit ? COLORS.DEBIT : COLORS.CREDIT};
`;