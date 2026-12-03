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

export const Input = styled.TextInput`
  background-color: ${COLORS.SURFACE};
  border-width: 1px;
  border-color: ${COLORS.BORDER};
  border-radius: ${SPACING.SM}px;
  padding: ${SPACING.MD}px;
  margin-bottom: ${SPACING.SM}px;
`;

export const AddBtn = styled.View`
  background-color: ${COLORS.PRIMARY};
  padding: ${SPACING.MD}px;
  border-radius: ${SPACING.SM}px;
  align-items: center;
  margin-bottom: ${SPACING.MD}px;
`;

export const AddLabel = styled.Text`
  color: ${COLORS.SURFACE};
  font-weight: 600;
`;

export const ItemRow = styled.View`
  flex-direction: row;
  align-items: center;
  padding: ${SPACING.MD}px;
  background-color: ${COLORS.SURFACE};
  margin-bottom: ${SPACING.SM}px;
  border-radius: ${SPACING.SM}px;
`;

export const Dot = styled.View<{color: string}>`
  width: 12px;
  height: 12px;
  border-radius: 6px;
  background-color: ${(props: {color: string}) => props.color};
  margin-right: ${SPACING.MD}px;
`;

export const Name = styled.Text`
  font-size: ${TYPOGRAPHY.BODY}px;
  color: ${COLORS.TEXT_PRIMARY};
`;