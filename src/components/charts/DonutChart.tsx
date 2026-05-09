import React from 'react';
import { Animated, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useEnter } from './useEnter';
import type { Theme } from '../../theme/tokens';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type Segment = { value: number; color: string; label?: string };

type Props = {
  size?: number;
  thickness?: number;
  segments: Segment[];
  theme: Theme;
  label?: React.ReactNode;
};

export function DonutChart({ size = 220, thickness = 18, segments, theme, label }: Props) {
  const v = useEnter([segments.map((s) => s.value).join('|')]);
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;

  let offset = 0;
  const arcs = segments.map((s, i) => {
    const len = (s.value / total) * c;
    const initialOffset = -offset;
    offset += len;
    const dashOffset = v.interpolate({
      inputRange: [0, 1],
      outputRange: [c, 0],
    });
    return { key: i, len, initialOffset, dashOffset, color: s.color };
  });

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={theme.hairlineSoft}
          strokeWidth={thickness}
        />
        {arcs.map(({ key, len, initialOffset, dashOffset, color }) => (
          <AnimatedCircle
            key={key}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={thickness}
            strokeLinecap="butt"
            strokeDasharray={`${len} ${c}`}
            strokeDashoffset={Animated.add(new Animated.Value(initialOffset), dashOffset) as unknown as number}
          />
        ))}
      </Svg>
      {label && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {label}
        </View>
      )}
    </View>
  );
}
