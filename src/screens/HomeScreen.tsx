import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Theme } from '../theme/tokens';
import { fonts } from '../theme/fonts';
import { fmtMoney } from '../theme/format';
import { useStore, CATEGORIES } from '../data/store';
import { Icon } from '../components/Icon';
import { MStat } from '../components/shared/MStat';
import { StackBar } from '../components/charts/StackBar';
import { ReserveRing } from '../components/charts/ReserveRing';
import { oklchToHex } from '../theme/oklch';

type Props = {
  theme: Theme;
  currency: string;
  go: (tab: string) => void;
  dark: boolean;
  onToggleDark: () => void;
};

export function HomeScreen({ theme, currency, go, dark, onToggleDark }: Props) {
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
      {/* Greeting */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <Text
            style={{
              fontFamily: fonts.mono,
              fontSize: 9.5,
              letterSpacing: 9.5 * 0.18,
              textTransform: 'uppercase',
              color: theme.ink3,
            }}
          >
            Mon · 04 May
          </Text>
          <Text
            style={{
              fontFamily: fonts.displayItalic,
              fontSize: 28,
              color: theme.ink,
              marginTop: 2,
            }}
          >
            Hi, Shivaji
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Pressable
            onPress={onToggleDark}
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: theme.bgInset,
              borderWidth: 1,
              borderColor: theme.hairlineSoft,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {dark ? (
              <Icon.Moon size={14} color={theme.ink2} />
            ) : (
              <Icon.Sun size={15} color={theme.ink2} />
            )}
          </Pressable>
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: theme.accentSoft,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontFamily: fonts.uiSemibold, fontSize: 12, color: theme.accentInk }}>SH</Text>
          </View>
        </View>
      </View>

      {/* Safe to spend */}
      <View
        style={{
          marginTop: 24,
          padding: 20,
          backgroundColor: theme.ink,
          borderRadius: 18,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            position: 'absolute',
            right: -50,
            top: -50,
            width: 180,
            height: 180,
            borderRadius: 90,
            backgroundColor: theme.accent,
            opacity: 0.4,
          }}
        />
        <Text
          style={{
            fontFamily: fonts.mono,
            fontSize: 9.5,
            letterSpacing: 9.5 * 0.18,
            textTransform: 'uppercase',
            color: theme.bg,
            opacity: 0.55,
          }}
        >
          Safe to spend · today
        </Text>
        <Text
          style={{
            fontFamily: fonts.mono,
            fontSize: 40,
            color: theme.bg,
            marginTop: 6,
            fontVariant: ['tabular-nums'],
            letterSpacing: -0.8,
          }}
        >
          {fmtMoney(s.safeDaily, currency)}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 10,
          }}
        >
          <Text style={{ fontFamily: fonts.ui, fontSize: 11, color: theme.bg, opacity: 0.7 }}>
            {s.daysLeft} days remain
          </Text>
          <Text style={{ fontFamily: fonts.ui, fontSize: 11, color: theme.bg, opacity: 0.7 }}>
            {fmtMoney(s.spendable, currency, { compact: true })} unreserved
          </Text>
        </View>
      </View>

      {/* Stats row */}
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
        <MStat theme={theme} label="Liquid" value={s.totalCash} currency={currency} />
        <MStat theme={theme} label="Invested" value={s.totalAssets} currency={currency} delta="+8.2%" pos />
      </View>

      {/* May spending */}
      <View
        style={{
          marginTop: 20,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'baseline',
        }}
      >
        <Text style={{ fontFamily: fonts.displayItalic, fontSize: 20, color: theme.ink }}>
          May spending
        </Text>
        <Text style={{ fontFamily: fonts.mono, fontSize: 11, color: theme.ink3 }}>3 cats active</Text>
      </View>

      <View style={{ marginTop: 12, gap: 10 }}>
        {CATEGORIES.slice(0, 4).map((c) => {
          const v = s.spentByCat[c.id] || 0;
          const b = s.budgets[c.id];
          const Ic = (Icon as Record<string, React.FC<any>>)[c.icon];
          const pct = (v / b) * 100;
          const tileBg = oklchToHex(0.95, 0.04, c.hue);
          const tileInk = oklchToHex(0.4, 0.13, c.hue);
          const barColor = oklchToHex(0.62, 0.12, c.hue);
          return (
            <View
              key={c.id}
              style={{
                padding: 14,
                backgroundColor: theme.panel,
                borderWidth: 1,
                borderColor: theme.hairlineSoft,
                borderRadius: 12,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    backgroundColor: tileBg,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ic size={14} color={tileInk} />
                </View>
                <Text
                  style={{
                    fontFamily: fonts.uiMedium,
                    fontSize: 13,
                    color: theme.ink,
                    flex: 1,
                  }}
                >
                  {c.label}
                </Text>
                <Text
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 13,
                    color: theme.ink,
                    fontVariant: ['tabular-nums'],
                  }}
                >
                  {fmtMoney(v, currency)}
                </Text>
              </View>
              <View style={{ marginTop: 10 }}>
                <StackBar spent={v} budget={b} theme={theme} color={barColor} height={5} />
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginTop: 6,
                  }}
                >
                  <Text style={{ fontFamily: fonts.mono, fontSize: 10, color: theme.ink3 }}>
                    of {fmtMoney(b, currency, { compact: true })}
                  </Text>
                  <Text style={{ fontFamily: fonts.mono, fontSize: 10, color: theme.ink3 }}>
                    {pct.toFixed(0)}%
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
      </View>

      {/* Reserves shortlist */}
      <View
        style={{
          marginTop: 24,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'baseline',
        }}
      >
        <Text style={{ fontFamily: fonts.displayItalic, fontSize: 20, color: theme.ink }}>
          Reserves
        </Text>
        <Pressable onPress={() => go('vault')}>
          <Text
            style={{
              fontFamily: fonts.mono,
              fontSize: 10,
              letterSpacing: 10 * 0.14,
              textTransform: 'uppercase',
              color: theme.ink2,
            }}
          >
            See all →
          </Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 12, marginHorizontal: -20 }}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
      >
        {s.reserves.map((r) => {
          const pct = (r.saved / r.target) * 100;
          return (
            <View
              key={r.id}
              style={{
                minWidth: 180,
                padding: 16,
                backgroundColor: theme.panel,
                borderWidth: 1,
                borderColor: theme.hairlineSoft,
                borderRadius: 12,
              }}
            >
              <ReserveRing size={40} thickness={3} pct={pct} color={theme.accent} theme={theme} />
              <Text
                style={{
                  fontFamily: fonts.displayItalic,
                  fontSize: 16,
                  color: theme.ink,
                  marginTop: 10,
                }}
              >
                {r.name}
              </Text>
              <Text style={{ fontFamily: fonts.mono, fontSize: 12, color: theme.ink, marginTop: 4 }}>
                {fmtMoney(r.saved, currency, { compact: true })}{' '}
                <Text style={{ color: theme.ink3 }}>
                  / {fmtMoney(r.target, currency, { compact: true })}
                </Text>
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </ScrollView>
  );
}
