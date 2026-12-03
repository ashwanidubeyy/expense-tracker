import React from 'react';
import Svg, {Circle, Path, Rect} from 'react-native-svg';
import {COLORS} from '../theme/colors';

type IconProps = {
  color: string;
  size?: number;
};

const HomeIcon = ({color, size = 24}: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M4 10.5L12 4l8 6.5V19a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1v-8.5z"
      fill={color}
    />
  </Svg>
);

const HistoryIcon = ({color, size = 24}: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={2} />
    <Path d="M12 7v6l4 2" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const InboxIcon = ({color, size = 24}: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x={4} y={6} width={16} height={12} rx={2} stroke={color} strokeWidth={2} />
    <Path d="M4 9l8 5 8-5" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const SettingsIcon = ({color, size = 24}: IconProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={3} fill={color} />
    <Path
      d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4l1.4-1.4M17 7l1.4-1.4"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </Svg>
);

export const TAB_ICONS: Record<
  string,
  (props: IconProps) => React.ReactElement
> = {
  Home: HomeIcon,
  History: HistoryIcon,
  Inbox: InboxIcon,
  Settings: SettingsIcon,
};

export const tabBarColors = {
  active: COLORS.TAB_ACTIVE,
  inactive: COLORS.TAB_INACTIVE,
};