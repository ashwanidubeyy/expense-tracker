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

export const TypeRow = styled.View`
  flex-direction: row;
  gap: ${SPACING.SM}px;
  margin-bottom: ${SPACING.MD}px;
`;

export const TypeChip = styled.View<{active: boolean}>`
  padding: ${SPACING.SM}px ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
  background-color: ${(props: {active: boolean}) =>
    props.active ? COLORS.PRIMARY : COLORS.SURFACE};
  border-width: 1px;
  border-color: ${COLORS.BORDER};
`;

export const TypeChipLabel = styled.Text<{active: boolean}>`
  color: ${(props: {active: boolean}) =>
    props.active ? COLORS.SURFACE : COLORS.TEXT_PRIMARY};
  font-weight: 600;
`;

export const Field = styled.View`
  margin-bottom: ${SPACING.MD}px;
`;

export const FieldLabel = styled.Text`
  font-size: ${TYPOGRAPHY.CAPTION}px;
  color: ${COLORS.TEXT_SECONDARY};
  margin-bottom: ${SPACING.XS}px;
`;

export const Input = styled.TextInput`
  background-color: ${COLORS.SURFACE};
  border-width: 1px;
  border-color: ${COLORS.BORDER};
  border-radius: ${SPACING.SM}px;
  padding: ${SPACING.MD}px;
  font-size: ${TYPOGRAPHY.BODY}px;
  color: ${COLORS.TEXT_PRIMARY};
`;

export const SaveBtn = styled.View`
  background-color: ${COLORS.PRIMARY};
  padding: ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
  align-items: center;
  margin-top: ${SPACING.LG}px;
`;

export const SaveLabel = styled.Text`
  color: ${COLORS.SURFACE};
  font-weight: 700;
  font-size: ${TYPOGRAPHY.BODY}px;
`;