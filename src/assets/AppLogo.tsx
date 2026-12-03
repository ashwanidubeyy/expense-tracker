import React from 'react';
import Svg, {Circle, Path, Rect} from 'react-native-svg';
import {COLORS} from '../theme/colors';

type Props = {
  size?: number;
};

const AppLogo = ({size = 48}: Props) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 96 96">
      <Rect width={96} height={96} rx={22} fill={COLORS.PRIMARY} />
      <Circle cx={48} cy={48} r={30} fill={COLORS.PRIMARY_LIGHT} opacity={0.35} />
      <Path
        d="M32 58V38c0-2.2 1.8-4 4-4h24c2.2 0 4 1.8 4 4v20"
        stroke={COLORS.TEXT_ON_PRIMARY}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
      <Path
        d="M30 42h36"
        stroke={COLORS.TEXT_ON_PRIMARY}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <Path
        d="M36 62h24"
        stroke={COLORS.TEXT_ON_PRIMARY}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <Path
        d="M56 34l10-8 8 10-12 14H52V34h4z"
        fill={COLORS.CREDIT}
      />
    </Svg>
  );
};

export default AppLogo;