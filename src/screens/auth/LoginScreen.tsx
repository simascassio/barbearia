// src/screens/auth/LoginScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform,
  ActivityIndicator, StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../theme';
import { AuthStackParamList } from '../../navigation';

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'>;
};

export default function LoginScreen({ navigation }: Props) {
  const [phone, setPhone]     = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  function formatPhone(raw: string) {
    const digits = raw.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2)  return digits;
    if (digits.length <= 7)  return `(${digits.slice(0,2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0,2)}) ${digits.slice(2,7)}-${digits.slice(7)}`;
  }

  async function handleContinue() {
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Digite um número válido com DDD.');
      return;
    }
    setError('');
    setLoading(true);

    // TODO: chamar API para enviar SMS/WhatsApp com código
    await new Promise((r) => setTimeout(r, 1000)); // simulação

    setLoading(false);
    navigation.navigate('VerifyCode', { phone: digits });
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg.primary} />

      {/* Logo */}
      <View style={styles.logoWrap}>
        <View style={styles.diamond}>
          <Text style={styles.diamondLetter}>J</Text>
        </View>
        <Text style={styles.logoText}>Barbearia João</Text>
        <Text style={styles.logoSub}>Botafogo · Rio de Janeiro</Text>
      </View>

      {/* Card de login */}
      <View style={styles.card}>
        <Text style={styles.title}>Entrar na sua conta</Text>
        <Text style={styles.subtitle}>
          Digite seu telefone para receber um código de verificação via WhatsApp.
        </Text>

        <Text style={styles.label}>Telefone</Text>
        <View style={[styles.inputWrap, error ? styles.inputError : null]}>
          <Ionicons name="phone-portrait-outline" size={18} color={Colors.text.muted} />
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={(v) => { setPhone(formatPhone(v)); setError(''); }}
            placeholder="(21) 99999-9999"
            placeholderTextColor={Colors.text.disabled}
            keyboardType="phone-pad"
            returnKeyType="done"
            onSubmitEditing={handleContinue}
            maxLength={15}
          />
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity
          style={[styles.btn, loading && styles.btnDisabled]}
          onPress={handleContinue}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading
            ? <ActivityIndicator color={Colors.bg.primary} />
            : <Text style={styles.btnText}>Continuar</Text>
          }
        </TouchableOpacity>

        <Text style={styles.terms}>
          Ao continuar, você concorda com nossos{' '}
          <Text style={styles.termsLink}>Termos de Uso</Text> e{' '}
          <Text style={styles.termsLink}>Política de Privacidade</Text>.
        </Text>
      </View>

      {/* Acesso sem login */}
      <TouchableOpacity style={styles.skipBtn} onPress={() => {/* navegar como visitante */}}>
        <Text style={styles.skipText}>Entrar como visitante</Text>
        <Ionicons name="arrow-forward" size={14} color={Colors.text.muted} />
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg.primary,
    paddingHorizontal: Spacing.xl,
    justifyContent: 'center',
  },
  logoWrap: {
    alignItems: 'center',
    marginBottom: Spacing.xxxl,
  },
  diamond: {
    width: 56,
    height: 56,
    backgroundColor: Colors.gold.default,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  diamondLetter: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.bg.primary,
  },
  logoText: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.medium,
    color: Colors.text.primary,
  },
  logoSub: {
    fontSize: FontSize.sm,
    color: Colors.text.muted,
    marginTop: 4,
  },
  card: {
    backgroundColor: Colors.bg.secondary,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    borderWidth: 0.5,
    borderColor: Colors.border.subtle,
  },
  title: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.medium,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: FontSize.sm,
    color: Colors.text.muted,
    lineHeight: 20,
    marginBottom: Spacing.xl,
  },
  label: {
    fontSize: FontSize.sm,
    color: Colors.text.secondary,
    marginBottom: Spacing.sm,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bg.tertiary,
    borderRadius: Radius.md,
    borderWidth: 0.5,
    borderColor: Colors.border.default,
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  inputError: {
    borderColor: Colors.error,
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: FontSize.base,
    color: Colors.text.primary,
  },
  errorText: {
    fontSize: FontSize.xs,
    color: Colors.error,
    marginBottom: Spacing.md,
    marginTop: -Spacing.sm,
  },
  btn: {
    backgroundColor: Colors.gold.default,
    borderRadius: Radius.md,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.sm,
  },
  btnDisabled: {
    opacity: 0.6,
  },
  btnText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.medium,
    color: Colors.bg.primary,
  },
  terms: {
    fontSize: FontSize.xs,
    color: Colors.text.disabled,
    textAlign: 'center',
    marginTop: Spacing.md,
    lineHeight: 18,
  },
  termsLink: {
    color: Colors.gold.default,
  },
  skipBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: Spacing.xl,
  },
  skipText: {
    fontSize: FontSize.sm,
    color: Colors.text.muted,
  },
});
