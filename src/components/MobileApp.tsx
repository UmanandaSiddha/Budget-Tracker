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

type TabId = 'home' | 'ledger' | 'vault' | 'portfolio';
type Tab = { id: TabId; label: string; icon: IconName };

const TABS: Tab[] = [
  { id: 'home', label: 'Home', icon: 'Home' },
  { id: 'ledger', label: 'Ledger', icon: 'Receipt' },
  { id: 'vault', label: 'Reserves', icon: 'Vault' },
  { id: 'portfolio', label: 'Assets', icon: 'Stocks' },
];

type Props = {
  theme: Theme;
  currency: string;
  dark: boolean;
  onToggleDark: () => void;
};

export function MobileApp({ theme, currency, dark, onToggleDark }: Props) {
  const [tab, setTab] = useState<TabId>('home');
  const [adding, setAdding] = useState(false);
  const insets = useSafeAreaInsets();

  const view = (() => {
    switch (tab) {
      case 'home':
        return (
          <HomeScreen
            theme={theme}
            currency={currency}
            go={(t) => setTab(t as TabId)}
            dark={dark}
            onToggleDark={onToggleDark}
          />
        );
      case 'ledger':
        return <LedgerScreen theme={theme} currency={currency} />;
      case 'vault':
        return <ReservesScreen theme={theme} currency={currency} />;
      case 'portfolio':
        return <PortfolioScreen theme={theme} currency={currency} />;
      default:
        return (
          <HomeScreen
            theme={theme}
            currency={currency}
            go={(t) => setTab(t as TabId)}
            dark={dark}
            onToggleDark={onToggleDark}
          />
        );
    }
  })();

  // 2 tabs on each side of the FAB
  const leftTabs = TABS.slice(0, 2);
  const rightTabs = TABS.slice(2);

  const renderTab = (t: Tab) => {
    const Ic = Icon[t.icon];
    const isActive = tab === t.id;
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
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      {view}

      {/* Tab bar — outer wrapper carries shadow only; FAB sits as absolute sibling so it isn't clipped */}
      <View
        pointerEvents="box-none"
        style={{
          position: 'absolute',
          left: 12,
          right: 12,
          bottom: insets.bottom > 0 ? insets.bottom : 12,
          ...Platform.select({
            ios: {
              shadowColor: dark ? '#000' : '#3c2814',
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
          tint={dark ? 'dark' : 'light'}
          style={{
            backgroundColor: theme.panel,
            borderRadius: 22,
            borderWidth: 1,
            borderColor: theme.hairline,
            overflow: 'hidden',
            paddingVertical: 8,
            paddingHorizontal: 6,
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          {leftTabs.map(renderTab)}
          {/* Spacer reserves space for the floating FAB */}
          <View style={{ width: 56 }} />
          {rightTabs.map(renderTab)}
        </BlurView>

        {/* FAB — positioned above the tab bar, outside the BlurView's clipped region */}
        <Pressable
          onPress={() => setAdding(true)}
          style={{
            position: 'absolute',
            top: -22,
            left: '50%',
            marginLeft: -28,
            width: 56,
            height: 56,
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
          <Icon.Plus size={20} stroke={2} color={theme.bg} />
        </Pressable>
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
