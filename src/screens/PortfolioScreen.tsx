import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Theme } from '../theme/tokens';
import { fonts } from '../theme/fonts';
import { fmtMoney } from '../theme/format';
import { useStore } from '../data/store';
import { DonutChart } from '../components/charts/DonutChart';

type Props = { theme: Theme; currency: string };

export function PortfolioScreen({ theme, currency }: Props) {
  const s = useStore();
  const insets = useSafeAreaInsets();

  const segments = s.assets.map((a) => ({
    value: a.units * a.last,
    color: a.color,
    label: a.name,
  }));

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.bg }}
      contentContainerStyle={{
        paddingTop: insets.top + 24,
        paddingHorizontal: 20,
        paddingBottom: 110,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Text
        style={{
          fontFamily: fonts.mono,
          fontSize: 9.5,
          letterSpacing: 9.5 * 0.18,
          textTransform: 'uppercase',
          color: theme.ink3,
        }}
      >
        Portfolio
      </Text>
      <Text
        style={{
          fontFamily: fonts.displayItalic,
          fontSize: 32,
          color: theme.ink,
          marginTop: 4,
        }}
      >
        Net invested
      </Text>
      <Text
        style={{
          fontFamily: fonts.mono,
          fontSize: 32,
          color: theme.ink,
          marginTop: 8,
          fontVariant: ['tabular-nums'],
          letterSpacing: -0.64,
        }}
      >
        {fmtMoney(s.totalAssets, currency, { compact: true })}
      </Text>
      <Text style={{ fontFamily: fonts.mono, fontSize: 12, color: theme.pos, marginTop: 4 }}>
        ↑ +8.2% · {fmtMoney(s.totalAssets * 0.082, currency, { compact: true })}
      </Text>

      <View style={{ alignItems: 'center', marginTop: 18 }}>
        <DonutChart
          size={180}
          thickness={18}
          segments={segments}
          theme={theme}
          label={
            <>
              <Text
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 9,
                  letterSpacing: 9 * 0.14,
                  color: theme.ink3,
                  textTransform: 'uppercase',
                }}
              >
                6 holdings
              </Text>
              <Text
                style={{
                  fontFamily: fonts.displayItalic,
                  fontSize: 18,
                  color: theme.ink,
                  marginTop: 2,
                }}
              >
                Diversified
              </Text>
            </>
          }
        />
      </View>

      <View style={{ marginTop: 18, gap: 8 }}>
        {s.assets.map((a) => {
          const value = a.units * a.last;
          const pl = ((a.last - a.avg) / a.avg) * 100;
          return (
            <View
              key={a.id}
              style={{
                paddingVertical: 12,
                paddingHorizontal: 14,
                backgroundColor: theme.panel,
                borderWidth: 1,
                borderColor: theme.hairlineSoft,
                borderRadius: 12,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <View style={{ width: 4, height: 36, backgroundColor: a.color, borderRadius: 1 }} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={{ fontFamily: fonts.uiMedium, fontSize: 13, color: theme.ink }}>
                  {a.name}
                </Text>
                <Text
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 9.5,
                    letterSpacing: 9.5 * 0.12,
                    textTransform: 'uppercase',
                    color: theme.ink3,
                    marginTop: 2,
                  }}
                >
                  {a.kind} · {a.units} units
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 13,
                    color: theme.ink,
                    fontVariant: ['tabular-nums'],
                  }}
                >
                  {fmtMoney(value, currency, { compact: true })}
                </Text>
                <Text
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 10,
                    color: pl >= 0 ? theme.pos : theme.neg,
                    marginTop: 2,
                  }}
                >
                  {pl >= 0 ? '+' : ''}
                  {pl.toFixed(1)}%
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
