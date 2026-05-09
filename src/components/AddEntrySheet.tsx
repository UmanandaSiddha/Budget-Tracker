import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { BlurView } from 'expo-blur';
import type { Theme } from '../theme/tokens';
import { fonts } from '../theme/fonts';
import { useStore, CATEGORIES } from '../data/store';
import { Icon } from './Icon';
import { oklchToHex } from '../theme/oklch';

type Props = { theme: Theme; currency: string; visible: boolean; onClose: () => void };

export function AddEntrySheet({ theme, currency, visible, onClose }: Props) {
  const s = useStore();
  const [amount, setAmount] = useState('');
  const [kind, setKind] = useState<'expense' | 'income'>('expense');
  const [cat, setCat] = useState('food');
  const [bank, setBank] = useState(s.banks[0].id);
  const [desc, setDesc] = useState('');

  const submit = () => {
    if (!amount) return;
    s.addTxn({
      date: '2026-05-04',
      desc: desc || 'Manual entry',
      cat: kind === 'expense' ? cat : null,
      bank,
      amount: kind === 'expense' ? -Math.abs(+amount) : Math.abs(+amount),
      ...(kind === 'income' ? { kind: 'income' as const } : {}),
    });
    setAmount('');
    setDesc('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable onPress={onClose} style={StyleSheet.absoluteFill}>
        <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
        <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(20,16,10,0.5)' }]} />
      </Pressable>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'flex-end' }}
        pointerEvents="box-none"
      >
        <View
          style={{
            backgroundColor: theme.panel,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            paddingHorizontal: 20,
            paddingTop: 14,
            paddingBottom: 28,
            maxHeight: '90%',
          }}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View
              style={{
                width: 36,
                height: 4,
                backgroundColor: theme.hairline,
                borderRadius: 2,
                alignSelf: 'center',
                marginBottom: 12,
              }}
            />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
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
                New entry
              </Text>
              <Pressable onPress={onClose}>
                <Icon.X size={16} color={theme.ink2} />
              </Pressable>
            </View>

            {/* Kind segmented */}
            <View
              style={{
                flexDirection: 'row',
                padding: 3,
                backgroundColor: theme.bgInset,
                borderRadius: 8,
                marginTop: 14,
              }}
            >
              {(['expense', 'income'] as const).map((k) => {
                const active = kind === k;
                return (
                  <Pressable
                    key={k}
                    onPress={() => setKind(k)}
                    style={{
                      flex: 1,
                      paddingVertical: 8,
                      backgroundColor: active ? theme.panel : 'transparent',
                      borderRadius: 6,
                      alignItems: 'center',
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: active ? fonts.uiMedium : fonts.ui,
                        fontSize: 12.5,
                        color: active ? theme.ink : theme.ink2,
                      }}
                    >
                      {k === 'expense' ? 'Expense' : 'Income'}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Amount */}
            <View
              style={{
                alignItems: 'center',
                paddingVertical: 12,
                paddingTop: 20,
                flexDirection: 'row',
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 28,
                  color: theme.ink3,
                  marginRight: 4,
                }}
              >
                {currency}
              </Text>
              <TextInput
                autoFocus
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
                placeholder="0"
                placeholderTextColor={theme.ink3}
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 48,
                  color: theme.ink,
                  width: 200,
                  letterSpacing: -0.96,
                  padding: 0,
                }}
              />
            </View>

            {/* Description */}
            <TextInput
              value={desc}
              onChangeText={setDesc}
              placeholder="Description"
              placeholderTextColor={theme.ink3}
              style={{
                width: '100%',
                padding: 12,
                marginTop: 4,
                borderWidth: 1,
                borderColor: theme.hairline,
                borderRadius: 8,
                backgroundColor: theme.bg,
                color: theme.ink,
                fontFamily: fonts.ui,
                fontSize: 13,
              }}
            />

            {/* Categories */}
            {kind === 'expense' && (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                {CATEGORIES.map((c) => {
                  const Ic = (Icon as Record<string, React.FC<any>>)[c.icon];
                  const active = cat === c.id;
                  return (
                    <Pressable
                      key={c.id}
                      onPress={() => setCat(c.id)}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 5,
                        paddingVertical: 6,
                        paddingHorizontal: 10,
                        backgroundColor: active ? oklchToHex(0.95, 0.05, c.hue) : 'transparent',
                        borderWidth: 1,
                        borderColor: active ? 'transparent' : theme.hairline,
                        borderRadius: 7,
                      }}
                    >
                      <Ic size={12} color={active ? oklchToHex(0.35, 0.13, c.hue) : theme.ink2} />
                      <Text
                        style={{
                          fontFamily: fonts.ui,
                          fontSize: 11.5,
                          color: active ? oklchToHex(0.35, 0.13, c.hue) : theme.ink2,
                        }}
                      >
                        {c.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            )}

            {/* Banks */}
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: 6,
                marginTop: 12,
              }}
            >
              {s.banks.map((b) => {
                const active = bank === b.id;
                return (
                  <Pressable
                    key={b.id}
                    onPress={() => setBank(b.id)}
                    style={{
                      width: '48.5%',
                      padding: 10,
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 8,
                      backgroundColor: active ? theme.bgInset : 'transparent',
                      borderWidth: 1,
                      borderColor: active ? theme.ink : theme.hairline,
                      borderRadius: 7,
                    }}
                  >
                    <View
                      style={{
                        width: 4,
                        height: 22,
                        backgroundColor: b.color,
                        borderRadius: 1,
                      }}
                    />
                    <View>
                      <Text style={{ fontFamily: fonts.uiMedium, fontSize: 11.5, color: theme.ink }}>
                        {b.name}
                      </Text>
                      <Text
                        style={{
                          fontFamily: fonts.mono,
                          fontSize: 9,
                          color: theme.ink3,
                          marginTop: 1,
                        }}
                      >
                        ····{b.last4}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>

            {/* Save button */}
            <Pressable
              onPress={submit}
              disabled={!amount}
              style={{
                width: '100%',
                paddingVertical: 14,
                marginTop: 18,
                backgroundColor: amount ? theme.ink : theme.hairline,
                borderRadius: 10,
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  fontFamily: fonts.uiMedium,
                  fontSize: 14,
                  color: theme.bg,
                }}
              >
                Save entry
              </Text>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
