import React, {PropsWithChildren} from 'react';
import {Pressable, PressableProps} from 'react-native';
import {Btn, Label} from './styles';

type Props = PropsWithChildren<
  PressableProps & {
    variant?: 'primary' | 'secondary' | 'ghost';
    label?: string;
  }
>;

const PrimaryButton = ({
  children,
  variant = 'primary',
  label,
  disabled,
  ...rest
}: Props) => (
  <Pressable
    disabled={disabled}
    android_ripple={{color: 'rgba(255,255,255,0.2)'}}
    hitSlop={12}
    accessibilityRole="button"
    {...rest}>
    {({pressed}: {pressed: boolean}) => (
      <Btn variant={variant} pressed={pressed} disabled={disabled}>
        <Label variant={variant}>{label ?? children}</Label>
      </Btn>
    )}
  </Pressable>
);

export default PrimaryButton;