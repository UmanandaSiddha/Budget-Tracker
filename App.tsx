import React, { useMemo, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts as useInstrumentSerif,
  InstrumentSerif_400Regular,
  InstrumentSerif_400Regular_Italic,
} from '@expo-google-fonts/instrument-serif';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import {
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
  JetBrainsMono_600SemiBold,
} from '@expo-google-fonts/jetbrains-mono';
import { buildTheme } from './src/theme/tokens';
import { StoreProvider } from './src/data/store';
import { MobileApp } from './src/components/MobileApp';

export default function App() {
  const [fontsLoaded] = useInstrumentSerif({
    InstrumentSerif_400Regular,
    InstrumentSerif_400Regular_Italic,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium,
    JetBrainsMono_600SemiBold,
  });

  const [dark, setDark] = useState(false);
  const theme = useMemo(() => buildTheme({ dark, accentKey: 'amber' }), [dark]);

  return (
    <SafeAreaProvider>
      <StatusBar style={dark ? 'light' : 'dark'} />
      {fontsLoaded ? (
        <StoreProvider>
          <MobileApp
            theme={theme}
            currency="₹"
            dark={dark}
            onToggleDark={() => setDark((d) => !d)}
          />
        </StoreProvider>
      ) : (
        <View style={{ flex: 1, backgroundColor: theme.bg, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator color={theme.ink2} />
        </View>
      )}
    </SafeAreaProvider>
  );
}
