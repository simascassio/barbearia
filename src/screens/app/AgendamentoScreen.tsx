// src/screens/app/AgendamentoScreen.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, FontSize } from '../../theme';

export default function AgendamentoScreen() {
  return (
    <View style={s.root}>
      <Text style={s.text}>AgendamentoScreen — em breve</Text>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg.primary, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: FontSize.base, color: Colors.text.muted },
});
