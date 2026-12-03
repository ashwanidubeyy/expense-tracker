import styled from 'styled-components/native';
import {COLORS} from '../../theme/colors';
import {SPACING} from '../../theme/spacing';
import {TYPOGRAPHY} from '../../theme/typography';

export const Btn = styled.View<{
  variant: 'primary' | 'secondary' | 'ghost';
  pressed: boolean;
  disabled?: boolean;
}>`
  padding: ${SPACING.MD}px;
  border-radius: 12px;
  align-items: center;
  opacity: ${(props: {disabled?: boolean; pressed: boolean}) =>
    props.disabled ? 0.5 : props.pressed ? 0.88 : 1};
  background-color: ${(props: {variant: string}) => {
    if (props.variant === 'secondary') {
      return COLORS.SURFACE;
    }
    if (props.variant === 'ghost') {
      return 'transparent';
    }
    return COLORS.PRIMARY;
  }};
  border-width: ${(props: {variant: string}) =>
    props.variant === 'secondary' ? 1 : 0}px;
  border-color: ${COLORS.BORDER};
`;

export const Label = styled.Text<{variant: 'primary' | 'secondary' | 'ghost'}>`
  font-size: ${TYPOGRAPHY.BODY}px;
  font-weight: 700;
  color: ${(props: {variant: string}) =>
    props.variant === 'primary' ? COLORS.TEXT_ON_PRIMARY : COLORS.TEXT_PRIMARY};
`;