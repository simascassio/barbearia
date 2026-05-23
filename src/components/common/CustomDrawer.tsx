// src/components/common/CustomDrawer.tsx
import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { DrawerContentComponentProps } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../theme';
import { useAuthStore } from '../../store/authStore';

type MenuItem = {
  key:   string;
  label: string;
  sub:   string;
  icon:  keyof typeof Ionicons.glyphMap;
  badge?: string;
  screen?: string;
};

const MENU_ITEMS: MenuItem[] = [
  { key: 'servicos',    label: 'Serviços',    sub: 'Cortes, barba e mais',        icon: 'cut-outline',          screen: 'ServicosTab' },
  { key: 'valores',     label: 'Valores',     sub: 'Tabela de preços',             icon: 'pricetag-outline',     screen: 'Valores' },
  { key: 'agendamento', label: 'Agendamento', sub: 'Escolha dia e horário',        icon: 'calendar-outline',     screen: 'AgendaTab', badge: 'NOVO' },
  { key: 'quemsomos',  label: 'Quem somos',  sub: 'Nossa história e equipe',      icon: 'people-outline',       screen: 'QuemSomos' },
  { key: 'avaliacoes',  label: 'Avaliações',  sub: '127 clientes satisfeitos',    icon: 'star-outline',         screen: 'Avaliações' },
  { key: 'chegada',     label: 'Como chegar', sub: 'Botafogo · RJ',               icon: 'location-outline' },
  { key: 'whatsapp',    label: 'Fale conosco',sub: 'WhatsApp direto',             icon: 'logo-whatsapp' },
];

export default function CustomDrawer(props: DrawerContentComponentProps) {
  const { navigation } = props;
  const user   = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  function handlePress(item: MenuItem) {
    navigation.closeDrawer();
    if (item.key === 'whatsapp') {
      // Abrir WhatsApp
      Alert.alert('WhatsApp', 'Abrindo WhatsApp...');
      return;
    }
    if (item.key === 'chegada') {
      // Abrir Maps
      Alert.alert('Mapa', 'Abrindo Google Maps...');
      return;
    }
    if (item.screen) {
      // Tabs ou screens do drawer
      navigation.navigate(item.screen as any);
    }
  }

  async function handleLogout() {
    Alert.alert('Sair', 'Deseja sair da sua conta?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: () => logout() },
    ]);
  }

  return (
    <View style={styles.container}>
      {/* Cabeçalho */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.closeDrawer()}>
          <Ionicons name="close" size={20} color={Colors.text.muted} />
        </TouchableOpacity>
        <View style={styles.logoRow}>
          <View style={styles.diamond}>
            <Text style={styles.diamondLetter}>J</Text>
          </View>
          <View>
            <Text style={styles.logoName}>Barbearia João</Text>
            <Text style={styles.logoSub}>Botafogo · RJ</Text>
          </View>
        </View>

        {/* Info do usuário logado */}
        {user && (
          <View style={styles.userCard}>
            <View style={styles.userAvatar}>
              <Text style={styles.userIniciais}>
                {user.name.slice(0, 2).toUpperCase()}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userPhone}>{user.phone}</Text>
            </View>
            <Ionicons name="chevron-forward" size={14} color={Colors.text.disabled} />
          </View>
        )}
      </View>

      {/* Itens */}
      <DrawerContentScrollView {...props} scrollEnabled={false} contentContainerStyle={{ paddingTop: 0 }}>
        <View style={styles.items}>
          {MENU_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.key}
              style={styles.item}
              onPress={() => handlePress(item)}
              activeOpacity={0.7}
            >
              <View style={styles.itemIcon}>
                <Ionicons name={item.icon} size={18} color={Colors.gold.default} />
              </View>
              <View style={styles.itemText}>
                <Text style={styles.itemLabel}>{item.label}</Text>
                <Text style={styles.itemSub}>{item.sub}</Text>
              </View>
              {item.badge ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              ) : (
                <Ionicons name="chevron-forward" size={14} color={Colors.border.strong} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </DrawerContentScrollView>

      {/* Rodapé */}
      <View style={styles.footer}>
        <View style={styles.socials}>
          {(['logo-instagram', 'logo-whatsapp', 'logo-google'] as const).map((icon) => (
            <TouchableOpacity key={icon} style={styles.socialBtn}>
              <Ionicons name={icon} size={16} color={Colors.text.muted} />
            </TouchableOpacity>
          ))}
        </View>

        {user && (
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={16} color={Colors.error} />
            <Text style={styles.logoutText}>Sair da conta</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.copy}>© 2026 Barbearia João · v1.0.0</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg.secondary,
  },
  header: {
    backgroundColor: Colors.bg.primary,
    padding: Spacing.xl,
    paddingTop: Spacing.xxxl,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border.subtle,
  },
  closeBtn: {
    alignSelf: 'flex-end',
    marginBottom: Spacing.lg,
    padding: 4,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.md },
  diamond: {
    width: 36, height: 36,
    backgroundColor: Colors.gold.default,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diamondLetter: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.bg.primary },
  logoName: { fontSize: FontSize.base, fontWeight: FontWeight.medium, color: Colors.text.primary },
  logoSub:  { fontSize: FontSize.xs, color: Colors.text.muted },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.bg.secondary,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    borderWidth: 0.5,
    borderColor: Colors.border.subtle,
  },
  userAvatar: {
    width: 36, height: 36,
    borderRadius: Radius.full,
    backgroundColor: Colors.gold.muted,
    borderWidth: 1,
    borderColor: Colors.gold.default,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userIniciais: { fontSize: FontSize.sm, fontWeight: FontWeight.medium, color: Colors.gold.default },
  userName:  { fontSize: FontSize.sm, fontWeight: FontWeight.medium, color: Colors.text.primary },
  userPhone: { fontSize: FontSize.xs, color: Colors.text.muted },

  items: { paddingVertical: Spacing.sm },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.md + 2,
    paddingHorizontal: Spacing.xl,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border.subtle,
  },
  itemIcon: {
    width: 24,
    alignItems: 'center',
  },
  itemText: { flex: 1 },
  itemLabel: { fontSize: FontSize.md, color: Colors.text.secondary },
  itemSub:   { fontSize: FontSize.xs, color: Colors.text.disabled, marginTop: 1 },
  badge: {
    backgroundColor: Colors.gold.default,
    borderRadius: Radius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: { fontSize: 9, fontWeight: FontWeight.bold, color: Colors.bg.primary },

  footer: {
    padding: Spacing.xl,
    borderTopWidth: 0.5,
    borderTopColor: Colors.border.subtle,
    gap: Spacing.sm,
  },
  socials: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.xs },
  socialBtn: {
    width: 38, height: 38,
    backgroundColor: Colors.bg.tertiary,
    borderWidth: 0.5,
    borderColor: Colors.border.default,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: Spacing.sm,
  },
  logoutText: { fontSize: FontSize.sm, color: Colors.error },
  copy:       { fontSize: FontSize.xs, color: Colors.text.disabled },
});
