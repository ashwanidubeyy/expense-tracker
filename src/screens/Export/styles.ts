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

export const FieldLabel = styled.Text`
  font-size: ${TYPOGRAPHY.CAPTION}px;
  color: ${COLORS.TEXT_SECONDARY};
  margin-bottom: ${SPACING.XS}px;
  margin-top: ${SPACING.SM}px;
`;

export const PickerBtn = styled.View`
  background-color: ${COLORS.SURFACE};
  padding: ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
  border-width: 1px;
  border-color: ${COLORS.BORDER};
`;

export const PickerLabel = styled.Text`
  font-size: ${TYPOGRAPHY.BODY}px;
  color: ${COLORS.TEXT_PRIMARY};
`;

export const Meta = styled.Text`
  margin: ${SPACING.MD}px 0;
  color: ${COLORS.TEXT_SECONDARY};
`;

export const SaveBtn = styled.View`
  background-color: ${COLORS.PRIMARY};
  padding: ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
  align-items: center;
`;

export const SaveLabel = styled.Text`
  color: ${COLORS.SURFACE};
  font-weight: 700;
`;