import React from 'react';
import { View, Text } from 'react-native';
import type { Theme } from '../../theme/tokens';
import { fonts } from '../../theme/fonts';
import { fmtMoney } from '../../theme/format';

type Props = {
  theme: Theme;
  label: string;
  value: number;
  currency: string;
  delta?: string;
  pos?: boolean;
};

export function MStat({ theme, label, value, currency, delta, pos }: Props) {
  return (
    <View
      style={{
        flex: 1,
        padding: 14,
        backgroundColor: theme.panel,
        borderWidth: 1,
        borderColor: theme.hairlineSoft,
        borderRadius: 12,
      }}
    >
      <Text
        style={{
          fontFamily: fonts.mono,
          fontSize: 9,
          letterSpacing: 9 * 0.16,
          textTransform: 'uppercase',
          color: theme.ink3,
        }}
      >
        {label}
      </Text>
      <Text
        style={{
          fontFamily: fonts.mono,
          fontSize: 18,
          color: theme.ink,
          marginTop: 6,
          fontVariant: ['tabular-nums'],
          letterSpacing: -0.18,
        }}
      >
        {fmtMoney(value, currency, { compact: true })}
      </Text>
      {delta && (
        <Text
          style={{
            fontFamily: fonts.mono,
            fontSize: 10,
            marginTop: 4,
            color: pos ? theme.pos : theme.neg,
          }}
        >
          {delta}
        </Text>
      )}
    </View>
  );
}
