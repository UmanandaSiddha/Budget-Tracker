import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Theme } from '../theme/tokens';
import { fonts } from '../theme/fonts';
import { fmtMoney } from '../theme/format';
import { useStore } from '../data/store';
import { Icon } from '../components/Icon';
import { ReserveRing } from '../components/charts/ReserveRing';

type Props = { theme: Theme; currency: string };

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDue(iso: string): string {
  const d = new Date(iso);
  return `${MONTHS_SHORT[d.getMonth()]} ${String(d.getDate()).padStart(2, '0')}`;
}

export function ReservesScreen({ theme, currency }: Props) {
  const s = useStore();
  const insets = useSafeAreaInsets();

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
        Reserves · 4 buckets
      </Text>
      <Text
        style={{
          fontFamily: fonts.displayItalic,
          fontSize: 30,
          color: theme.ink,
          marginTop: 4,
        }}
      >
        Money with a job.
      </Text>

      <View
        style={{
          marginTop: 18,
          padding: 18,
          backgroundColor: theme.accentSoft,
          borderRadius: 14,
          borderWidth: 1,
          borderColor: theme.accent,
        }}
      >
        <Text
          style={{
            fontFamily: fonts.mono,
            fontSize: 9.5,
            letterSpacing: 9.5 * 0.16,
            textTransform: 'uppercase',
            color: theme.accentInk,
            opacity: 0.7,
          }}
        >
          Locked total
        </Text>
        <Text
          style={{
            fontFamily: fonts.mono,
            fontSize: 32,
            color: theme.accentInk,
            marginTop: 6,
            fontVariant: ['tabular-nums'],
          }}
        >
          {fmtMoney(s.totalReserved, currency, { compact: true })}
        </Text>
        <Text
          style={{
            marginTop: 10,
            fontFamily: fonts.ui,
            fontSize: 11.5,
            color: theme.accentInk,
            opacity: 0.7,
          }}
        >
          That keeps your safe-to-spend at{' '}
          <Text style={{ fontFamily: fonts.monoSemibold }}>
            {fmtMoney(s.safeDaily, currency)}/day
          </Text>
          .
        </Text>
      </View>

      <View style={{ marginTop: 18, gap: 10 }}>
        {s.reserves.map((r) => {
          const pct = (r.saved / r.target) * 100;
          const Ic =
            (Icon as Record<string, React.FC<any>>)[r.icon] ?? Icon.Vault;
          return (
            <View
              key={r.id}
              style={{
                padding: 16,
                backgroundColor: theme.panel,
                borderWidth: 1,
                borderColor: theme.hairlineSoft,
                borderRadius: 14,
                flexDirection: 'row',
                gap: 14,
                alignItems: 'center',
              }}
            >
              <ReserveRing size={48} thickness={4} pct={pct} color={theme.accent} theme={theme} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Ic size={12} color={theme.ink3} />
                  <Text
                    style={{
                      fontFamily: fonts.mono,
                      fontSize: 9.5,
                      letterSpacing: 9.5 * 0.14,
                      textTransform: 'uppercase',
                      color: theme.ink3,
                    }}
                  >
                    {r.due ? formatDue(r.due) : 'Open-ended'}
                  </Text>
                </View>
                <Text
                  style={{
                    fontFamily: fonts.displayItalic,
                    fontSize: 17,
                    color: theme.ink,
                    marginTop: 2,
                  }}
                >
                  {r.name}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4, marginTop: 2 }}>
                  <Text style={{ fontFamily: fonts.mono, fontSize: 13, color: theme.ink }}>
                    {fmtMoney(r.saved, currency, { compact: true })}
                  </Text>
                  <Text style={{ fontFamily: fonts.mono, fontSize: 11, color: theme.ink3 }}>
                    / {fmtMoney(r.target, currency, { compact: true })}
                  </Text>
                </View>
              </View>
              <Text style={{ fontFamily: fonts.mono, fontSize: 11, color: theme.ink3 }}>
                {pct.toFixed(0)}%
              </Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
