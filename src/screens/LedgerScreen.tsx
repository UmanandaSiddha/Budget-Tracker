import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Theme } from '../theme/tokens';
import { fonts } from '../theme/fonts';
import { useStore, CATEGORIES } from '../data/store';
import { Icon } from '../components/Icon';
import { oklchToHex } from '../theme/oklch';

type Props = { theme: Theme; currency: string };

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDateLabel(iso: string): string {
  const d = new Date(iso);
  const day = String(d.getDate()).padStart(2, '0');
  return `${WEEKDAYS[d.getDay()]}, ${day} ${MONTHS[d.getMonth()]}`;
}

export function LedgerScreen({ theme, currency }: Props) {
  const s = useStore();
  const insets = useSafeAreaInsets();
  const [bankF, setBankF] = useState<string>('all');

  const list = s.txns.filter((t) => bankF === 'all' || t.bank === bankF);
  const groups: Record<string, typeof list> = {};
  list.forEach((t) => {
    (groups[t.date] = groups[t.date] || []).push(t);
  });
  const sortedDates = Object.keys(groups).sort().reverse();
  const banks = [{ id: 'all', name: 'All', last4: '' }, ...s.banks];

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
        Ledger
      </Text>
      <Text
        style={{
          fontFamily: fonts.displayItalic,
          fontSize: 32,
          color: theme.ink,
          marginTop: 4,
        }}
      >
        All entries
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 16, marginHorizontal: -20 }}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
      >
        {banks.map((b) => {
          const active = bankF === b.id;
          return (
            <Pressable
              key={b.id}
              onPress={() => setBankF(b.id)}
              style={{
                paddingVertical: 7,
                paddingHorizontal: 12,
                borderWidth: 1,
                borderColor: active ? theme.ink : theme.hairline,
                backgroundColor: active ? theme.ink : 'transparent',
                borderRadius: 999,
              }}
            >
              <Text
                style={{
                  fontFamily: fonts.ui,
                  fontSize: 12,
                  color: active ? theme.bg : theme.ink2,
                }}
              >
                {b.name}
                {b.last4 ? ` ····${b.last4}` : ''}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={{ marginTop: 18 }}>
        {sortedDates.map((date) => (
          <View key={date} style={{ marginBottom: 18 }}>
            <Text
              style={{
                fontFamily: fonts.mono,
                fontSize: 9.5,
                letterSpacing: 9.5 * 0.16,
                textTransform: 'uppercase',
                color: theme.ink3,
                marginBottom: 8,
              }}
            >
              {formatDateLabel(date)}
            </Text>
            <View
              style={{
                backgroundColor: theme.panel,
                borderWidth: 1,
                borderColor: theme.hairlineSoft,
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              {groups[date].map((t, i) => {
                const cat = CATEGORIES.find((c) => c.id === t.cat);
                const bank = s.banks.find((b) => b.id === t.bank)!;
                const Ic = cat
                  ? (Icon as Record<string, React.FC<any>>)[cat.icon]
                  : Icon.ArrowDown;
                const tileBg = cat ? oklchToHex(0.95, 0.04, cat.hue) : theme.bgInset;
                const tileInk = cat ? oklchToHex(0.4, 0.13, cat.hue) : theme.pos;
                return (
                  <View
                    key={t.id}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 10,
                      paddingVertical: 12,
                      paddingHorizontal: 14,
                      borderTopWidth: i ? 1 : 0,
                      borderTopColor: theme.hairlineSoft,
                    }}
                  >
                    <View
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        backgroundColor: tileBg,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ic size={13} color={tileInk} />
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text
                        numberOfLines={1}
                        style={{
                          fontFamily: fonts.uiMedium,
                          fontSize: 13,
                          color: theme.ink,
                        }}
                      >
                        {t.desc}
                      </Text>
                      <Text
                        style={{
                          fontFamily: fonts.mono,
                          fontSize: 10,
                          color: theme.ink3,
                          marginTop: 2,
                        }}
                      >
                        {bank.name}
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontFamily: fonts.mono,
                        fontSize: 13,
                        color: t.amount > 0 ? theme.pos : theme.ink,
                        fontVariant: ['tabular-nums'],
                      }}
                    >
                      {t.amount > 0 ? '+' : '−'}
                      {currency}
                      {Math.abs(t.amount).toLocaleString('en-IN')}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
