import React from 'react';
import { Animated } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useEnter } from './useEnter';
import type { Theme } from '../../theme/tokens';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type Props = {
  size?: number;
  thickness?: number;
  pct: number;
  color: string;
  theme: Theme;
};

export function ReserveRing({ size = 64, thickness = 5, pct, color, theme }: Props) {
  const v = useEnter([pct]);
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const target = (Math.max(0, Math.min(100, pct)) / 100) * c;
  const offset = v.interpolate({ inputRange: [0, 1], outputRange: [c, c - target] });

  return (
    <Svg width={size} height={size} style={{ transform: [{ rotate: '-90deg' }] }}>
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={theme.hairlineSoft}
        strokeWidth={thickness}
      />
      <AnimatedCircle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={thickness}
        strokeLinecap="round"
        strokeDasharray={`${c} ${c}`}
        strokeDashoffset={offset as unknown as number}
      />
    </Svg>
  );
}
