import React from 'react';
import { Animated, View } from 'react-native';
import { useEnter } from './useEnter';
import type { Theme } from '../../theme/tokens';

type Props = {
  spent: number;
  budget: number;
  color: string;
  theme: Theme;
  height?: number;
};

export function StackBar({ spent, budget, color, theme, height = 6 }: Props) {
  const v = useEnter([spent, budget]);
  const pct = budget > 0 ? Math.min(120, (spent / budget) * 100) : 0;
  const over = pct > 100;
  const main = Math.min(pct, 100);

  const mainW = v.interpolate({ inputRange: [0, 1], outputRange: ['0%', `${main}%`] });
  const overW = v.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', `${Math.max(0, pct - 100)}%`],
  });

  return (
    <View
      style={{
        height,
        backgroundColor: theme.hairlineSoft,
        borderRadius: 999,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Animated.View
        style={{
          height: '100%',
          width: mainW,
          backgroundColor: over ? theme.neg : color,
        }}
      />
      {over && (
        <Animated.View
          style={{
            position: 'absolute',
            top: 0,
            left: '100%',
            height: '100%',
            width: overW,
            backgroundColor: theme.neg,
            opacity: 0.4,
            transform: [{ translateX: -1 }],
          }}
        />
      )}
    </View>
  );
}
