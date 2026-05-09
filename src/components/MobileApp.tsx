import React, { useState } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import type { Theme } from '../theme/tokens';
import { fonts } from '../theme/fonts';
import { Icon, IconName } from './Icon';
import { HomeScreen } from '../screens/HomeScreen';
import { LedgerScreen } from '../screens/LedgerScreen';
import { ReservesScreen } from '../screens/ReservesScreen';
import { PortfolioScreen } from '../screens/PortfolioScreen';
import { AddEntrySheet } from './AddEntrySheet';

type TabId = 'home' | 'ledger' | 'add' | 'vault' | 'portfolio';
type Tab = { id: TabId; label: string; icon: IconName };

const TABS: Tab[] = [
  { id: 'home', label: 'Home', icon: 'Home' },
  { id: 'ledger', label: 'Ledger', icon: 'Receipt' },
  { id: 'add', label: '', icon: 'Plus' },
  { id: 'vault', label: 'Reserves', icon: 'Vault' },
  { id: 'portfolio', label: 'Assets', icon: 'Stocks' },
];

type Props = { theme: Theme; currency: string };

export function MobileApp({ theme, currency }: Props) {
  const [tab, setTab] = useState<TabId>('home');
  const [adding, setAdding] = useState(false);
  const insets = useSafeAreaInsets();

  const view = (() => {
    switch (tab) {
      case 'home':
        return <HomeScreen theme={theme} currency={currency} go={(t) => setTab(t as TabId)} />;
      case 'ledger':
        return <LedgerScreen theme={theme} currency={currency} />;
      case 'vault':
        return <ReservesScreen theme={theme} currency={currency} />;
      case 'portfolio':
        return <PortfolioScreen theme={theme} currency={currency} />;
      default:
        return <HomeScreen theme={theme} currency={currency} go={(t) => setTab(t as TabId)} />;
    }
  })();

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      {view}

      {/* Tab bar */}
      <View
        style={{
          position: 'absolute',
          left: 12,
          right: 12,
          bottom: insets.bottom > 0 ? insets.bottom : 12,
          borderRadius: 22,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: theme.hairline,
          ...Platform.select({
            ios: {
              shadowColor: '#3c2814',
              shadowOpacity: 0.25,
              shadowRadius: 16,
              shadowOffset: { width: 0, height: 8 },
            },
            android: { elevation: 8 },
            default: {},
          }),
        }}
      >
        <BlurView
          intensity={20}
          tint="light"
          style={{
            backgroundColor: theme.panel,
            paddingVertical: 8,
            paddingHorizontal: 6,
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          {TABS.map((t) => {
            const Ic = Icon[t.icon];
            const isActive = tab === t.id;
            if (t.id === 'add') {
              return (
                <Pressable
                  key={t.id}
                  onPress={() => setAdding(true)}
                  style={{
                    width: 56,
                    height: 56,
                    marginTop: -22,
                    backgroundColor: theme.ink,
                    borderRadius: 28,
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...Platform.select({
                      ios: {
                        shadowColor: '#000',
                        shadowOpacity: 0.25,
                        shadowRadius: 8,
                        shadowOffset: { width: 0, height: 6 },
                      },
                      android: { elevation: 6 },
                      default: {},
                    }),
                  }}
                >
                  <Ic size={20} stroke={2} color={theme.bg} />
                </Pressable>
              );
            }
            return (
              <Pressable
                key={t.id}
                onPress={() => setTab(t.id)}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  gap: 3,
                  paddingVertical: 8,
                  paddingHorizontal: 4,
                }}
              >
                <Ic
                  size={18}
                  stroke={isActive ? 1.8 : 1.5}
                  color={isActive ? theme.ink : theme.ink3}
                />
                <Text
                  style={{
                    fontFamily: isActive ? fonts.monoSemibold : fonts.mono,
                    fontSize: 9,
                    letterSpacing: 9 * 0.1,
                    textTransform: 'uppercase',
                    color: isActive ? theme.ink : theme.ink3,
                  }}
                >
                  {t.label}
                </Text>
              </Pressable>
            );
          })}
        </BlurView>
      </View>

      <AddEntrySheet
        theme={theme}
        currency={currency}
        visible={adding}
        onClose={() => setAdding(false)}
      />
    </View>
  );
}
