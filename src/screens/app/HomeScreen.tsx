// src/screens/app/HomeScreen.tsx
import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar,
} from 'react-native';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../theme';
import { useAuthStore } from '../../store/authStore';

// ─── Dados mock ────────────────────────────────────────────────
const SERVICOS = [
  { id: '1', icon: 'cut-outline',           nome: 'Corte masculino',   valor: 45,  desc: 'Tesoura, máquina ou degradê' },
  { id: '2', icon: 'sparkles-outline',      nome: 'Barba completa',    valor: 35,  desc: 'Navalha, toalha quente e óleo' },
  { id: '3', icon: 'color-wand-outline',    nome: 'Combo corte + barba', valor: 70, desc: 'O nosso carro-chefe' },
  { id: '4', icon: 'water-outline',         nome: 'Hidratação capilar', valor: 30, desc: 'Nutrição e brilho para o cabelo' },
];

const HORARIOS = ['09:00', '10:30', '11:00', '14:00', '16:30'];

const EQUIPE = [
  { iniciais: 'JO', nome: 'João',   esp: 'Fundador · Degradê',  estrelas: 5 },
  { iniciais: 'RL', nome: 'Rafael', esp: 'Barba clássica',       estrelas: 5 },
  { iniciais: 'MK', nome: 'Marcos', esp: 'Corte + coloração',    estrelas: 4 },
];

const REVIEWS = [
  {
    iniciais: 'MR', nome: 'Marcos Rocha', tempo: 'há 2 dias', estrelas: 5,
    texto: 'Melhor barbearia que já fui. O João é um artista, saí completamente diferente.',
    servico: 'Corte + barba',
  },
  {
    iniciais: 'TP', nome: 'Thiago Pires', tempo: 'há 5 dias', estrelas: 5,
    texto: 'Atendimento top e preço justo. Já sou cliente fiel há 3 anos.',
    servico: 'Corte masculino',
  },
];

// ─── Componentes menores ───────────────────────────────────────
function Estrelas({ n, size = 12 }: { n: number; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 1 }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Ionicons
          key={i}
          name={i < n ? 'star' : 'star-outline'}
          size={size}
          color={Colors.gold.default}
        />
      ))}
    </View>
  );
}

// ─── Tela principal ────────────────────────────────────────────
export default function HomeScreen() {
  const navigation      = useNavigation();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const [horarioSel, setHorarioSel] = useState('09:00');

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg.primary} />

      {/* ── Topbar ── */}
      <View style={styles.topbar}>
        <View style={styles.logoMark}>
          <View style={styles.diamond}>
            <Text style={styles.diamondLetter}>J</Text>
          </View>
          <View>
            <Text style={styles.logoText}>Barbearia João</Text>
            <Text style={styles.logoSub}>Botafogo · RJ</Text>
          </View>
        </View>

        <View style={styles.topActions}>
          {/* Sino só aparece se o usuário estiver logado */}
          {isAuthenticated && (
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="notifications-outline" size={22} color={Colors.text.secondary} />
              <View style={styles.notifDot} />
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={styles.hamburger}
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <View style={[styles.bar, { width: 20 }]} />
            <View style={[styles.bar, { width: 14 }]} />
            <View style={[styles.bar, { width: 17 }]} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Hero ── */}
        <View style={styles.hero}>
          <View style={styles.heroBadge}>
            <View style={styles.heroDot} />
            <Text style={styles.heroBadgeText}>Aberto agora · fecha às 20h</Text>
          </View>
          <Text style={styles.heroH1}>Arte que{'\n'}transforma{'\n'}<Text style={styles.heroGold}>sua imagem.</Text></Text>
          <Text style={styles.heroDesc}>
            Cortes modernos, barba impecável e um atendimento que faz a diferença.
            Há mais de 10 anos cuidando do estilo dos homens do Rio.
          </Text>
          <View style={styles.heroActions}>
            <TouchableOpacity style={styles.btnPrimary}>
              <Ionicons name="calendar-outline" size={16} color={Colors.bg.primary} />
              <Text style={styles.btnPrimaryText}>Agendar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnGhost}>
              <Ionicons name="play-outline" size={15} color={Colors.text.muted} />
              <Text style={styles.btnGhostText}>Ver serviços</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Stats ── */}
        <View style={styles.statsRow}>
          {[
            { num: '10+', lbl: 'Anos de exp.' },
            { num: '4.9', lbl: 'Avaliação' },
            { num: '2k+', lbl: 'Clientes' },
          ].map((s, i) => (
            <View key={i} style={[styles.statBox, i < 2 && styles.statBorder]}>
              <Text style={styles.statNum}>{s.num}</Text>
              <Text style={styles.statLbl}>{s.lbl}</Text>
            </View>
          ))}
        </View>

        {/* ── Serviços ── */}
        <View style={styles.section}>
          <View style={styles.secHeader}>
            <Text style={styles.secTitle}>Nossos serviços</Text>
            <TouchableOpacity><Text style={styles.secLink}>Ver todos</Text></TouchableOpacity>
          </View>
          {SERVICOS.map((s) => (
            <TouchableOpacity key={s.id} style={styles.servicoItem} activeOpacity={0.7}>
              <View style={styles.servicoIcon}>
                <Ionicons name={s.icon as any} size={20} color={Colors.gold.default} />
              </View>
              <View style={styles.servicoInfo}>
                <Text style={styles.servicoNome}>{s.nome}</Text>
                <Text style={styles.servicoDesc}>{s.desc}</Text>
              </View>
              <View style={styles.servicoRight}>
                <Text style={styles.servicoValor}>R$ {s.valor}</Text>
                <Ionicons name="chevron-forward" size={14} color={Colors.text.disabled} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Agendamento ── */}
        <View style={styles.section}>
          <View style={styles.secHeader}>
            <Text style={styles.secTitle}>Agendar horário</Text>
            <Text style={styles.secMuted}>Hoje, sáb 23/05</Text>
          </View>
          <View style={styles.agendaCard}>
            <View style={styles.agendaTop}>
              <View>
                <Text style={styles.agendaLabel}>Próxima disponibilidade</Text>
                <Text style={styles.agendaDate}>Hoje · {horarioSel}h</Text>
              </View>
              <View style={styles.vagasBadge}>
                <Text style={styles.vagasText}>6 vagas livres</Text>
              </View>
            </View>
            <View style={styles.horariosRow}>
              {HORARIOS.map((h) => (
                <TouchableOpacity
                  key={h}
                  style={[styles.horarioPill, horarioSel === h && styles.horarioPillSel]}
                  onPress={() => setHorarioSel(h)}
                >
                  <Text style={[styles.horarioText, horarioSel === h && styles.horarioTextSel]}>{h}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* ── Equipe ── */}
        <View style={styles.section}>
          <View style={styles.secHeader}>
            <Text style={styles.secTitle}>Nossa equipe</Text>
            <TouchableOpacity><Text style={styles.secLink}>Perfis</Text></TouchableOpacity>
          </View>
          <View style={styles.equipeRow}>
            {EQUIPE.map((b) => (
              <TouchableOpacity key={b.nome} style={styles.barbCard} activeOpacity={0.7}>
                <View style={styles.barbAvatar}>
                  <Text style={styles.barbIniciais}>{b.iniciais}</Text>
                </View>
                <Text style={styles.barbNome}>{b.nome}</Text>
                <Text style={styles.barbEsp}>{b.esp}</Text>
                <Estrelas n={b.estrelas} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── Reviews ── */}
        <View style={styles.section}>
          <View style={styles.secHeader}>
            <Text style={styles.secTitle}>O que dizem</Text>
            <TouchableOpacity><Text style={styles.secLink}>127 avaliações</Text></TouchableOpacity>
          </View>
          {REVIEWS.map((r) => (
            <View key={r.nome} style={styles.reviewCard}>
              <View style={styles.reviewTop}>
                <View style={styles.reviewAvatar}>
                  <Text style={styles.reviewIniciais}>{r.iniciais}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.reviewNome}>{r.nome}</Text>
                  <Text style={styles.reviewTempo}>{r.tempo}</Text>
                </View>
                <Estrelas n={r.estrelas} />
              </View>
              <Text style={styles.reviewTexto}>"{r.texto}"</Text>
              <View style={styles.reviewTag}>
                <Text style={styles.reviewTagText}>{r.servico}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* ── Como chegar ── */}
        <View style={styles.section}>
          <View style={styles.secHeader}>
            <Text style={styles.secTitle}>Como chegar</Text>
            <TouchableOpacity><Text style={styles.secLink}>Abrir mapa</Text></TouchableOpacity>
          </View>
          <View style={styles.localCard}>
            {/* Placeholder do Google Maps */}
            <View style={styles.mapPlaceholder}>
              <Ionicons name="map-outline" size={28} color={Colors.gold.default} />
              <Text style={styles.mapHint}>Mapa integrado aqui</Text>
            </View>
            <View style={styles.localInfo}>
              <View>
                <Text style={styles.localRua}>Rua das Palmeiras, 147</Text>
                <Text style={styles.localBairro}>Botafogo · Rio de Janeiro</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.localAberto}>Aberto</Text>
                <Text style={styles.localHrs}>Seg–Sáb · 8h–20h</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{ height: Spacing.xxxl }} />
      </ScrollView>
    </View>
  );
}

// ─── Styles ────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.bg.primary },

  topbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border.subtle,
  },
  logoMark: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  diamond: {
    width: 32,
    height: 32,
    backgroundColor: Colors.gold.default,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diamondLetter: { fontSize: FontSize.base, fontWeight: FontWeight.bold, color: Colors.bg.primary },
  logoText: { fontSize: FontSize.md, fontWeight: FontWeight.medium, color: Colors.text.primary },
  logoSub:  { fontSize: FontSize.xs, color: Colors.text.muted },
  topActions: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  iconBtn:    { position: 'relative' },
  notifDot: {
    position: 'absolute', top: -2, right: -2,
    width: 8, height: 8,
    backgroundColor: Colors.gold.default,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.bg.primary,
  },
  hamburger: { gap: 4, padding: 4 },
  bar: { height: 1.5, backgroundColor: Colors.gold.default, borderRadius: 2 },

  hero: { padding: Spacing.xl, paddingBottom: Spacing.xxl },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.bg.secondary,
    borderWidth: 0.5,
    borderColor: Colors.border.default,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginBottom: Spacing.lg,
  },
  heroDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.gold.default },
  heroBadgeText: { fontSize: FontSize.xs, color: Colors.text.muted },
  heroH1: { fontSize: 30, fontWeight: FontWeight.medium, color: Colors.text.primary, lineHeight: 38, marginBottom: Spacing.md },
  heroGold: { color: Colors.gold.default },
  heroDesc: { fontSize: FontSize.sm, color: Colors.text.muted, lineHeight: 22, marginBottom: Spacing.xl },
  heroActions: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'center' },
  btnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.gold.default,
    paddingHorizontal: Spacing.xl,
    paddingVertical: 12,
    borderRadius: Radius.md,
  },
  btnPrimaryText: { fontSize: FontSize.md, fontWeight: FontWeight.medium, color: Colors.bg.primary },
  btnGhost: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'transparent',
    paddingHorizontal: Spacing.lg,
    paddingVertical: 12,
    borderRadius: Radius.md,
    borderWidth: 0.5,
    borderColor: Colors.border.default,
  },
  btnGhostText: { fontSize: FontSize.md, color: Colors.text.muted },

  statsRow: {
    flexDirection: 'row',
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: Colors.border.subtle,
  },
  statBox: { flex: 1, paddingVertical: Spacing.lg, alignItems: 'center' },
  statBorder: { borderRightWidth: 0.5, borderRightColor: Colors.border.subtle },
  statNum: { fontSize: FontSize.xl, fontWeight: FontWeight.medium, color: Colors.gold.default },
  statLbl: { fontSize: FontSize.xs, color: Colors.text.muted, marginTop: 2 },

  section: { padding: Spacing.xl, paddingTop: Spacing.lg },
  secHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.md },
  secTitle: { fontSize: FontSize.md, fontWeight: FontWeight.medium, color: Colors.text.primary },
  secLink:  { fontSize: FontSize.sm, color: Colors.gold.default },
  secMuted: { fontSize: FontSize.sm, color: Colors.text.muted },

  servicoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.bg.secondary,
    borderWidth: 0.5,
    borderColor: Colors.border.subtle,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  servicoIcon: {
    width: 44, height: 44,
    backgroundColor: Colors.bg.tertiary,
    borderWidth: 0.5,
    borderColor: Colors.border.default,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  servicoInfo:  { flex: 1 },
  servicoNome:  { fontSize: FontSize.md, fontWeight: FontWeight.medium, color: Colors.text.primary },
  servicoDesc:  { fontSize: FontSize.xs, color: Colors.text.muted, marginTop: 2 },
  servicoRight: { alignItems: 'flex-end', gap: 4 },
  servicoValor: { fontSize: FontSize.md, fontWeight: FontWeight.medium, color: Colors.gold.default },

  agendaCard: {
    backgroundColor: Colors.bg.secondary,
    borderWidth: 0.5,
    borderColor: Colors.border.subtle,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
  },
  agendaTop:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: Spacing.md },
  agendaLabel: { fontSize: FontSize.xs, color: Colors.text.muted, marginBottom: 4 },
  agendaDate:  { fontSize: FontSize.base, fontWeight: FontWeight.medium, color: Colors.text.primary },
  vagasBadge: {
    backgroundColor: '#1c2e1c',
    borderWidth: 0.5,
    borderColor: '#2a3d2a',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
  },
  vagasText:    { fontSize: FontSize.xs, color: Colors.success },
  horariosRow:  { flexDirection: 'row', gap: Spacing.sm, flexWrap: 'wrap' },
  horarioPill: {
    backgroundColor: Colors.bg.tertiary,
    borderWidth: 0.5,
    borderColor: Colors.border.default,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  horarioPillSel: { backgroundColor: Colors.gold.default, borderColor: Colors.gold.default },
  horarioText:    { fontSize: FontSize.sm, color: Colors.text.muted },
  horarioTextSel: { color: Colors.bg.primary, fontWeight: FontWeight.medium },

  equipeRow: { flexDirection: 'row', gap: Spacing.sm },
  barbCard: {
    flex: 1,
    backgroundColor: Colors.bg.secondary,
    borderWidth: 0.5,
    borderColor: Colors.border.subtle,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    gap: 6,
  },
  barbAvatar: {
    width: 48, height: 48,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.gold.default,
    backgroundColor: Colors.bg.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barbIniciais: { fontSize: FontSize.md, fontWeight: FontWeight.medium, color: Colors.gold.default },
  barbNome:     { fontSize: FontSize.sm, fontWeight: FontWeight.medium, color: Colors.text.primary },
  barbEsp:      { fontSize: 10, color: Colors.text.muted, textAlign: 'center' },

  reviewCard: {
    backgroundColor: Colors.bg.secondary,
    borderWidth: 0.5,
    borderColor: Colors.border.subtle,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  reviewTop:    { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.sm },
  reviewAvatar: {
    width: 38, height: 38,
    borderRadius: Radius.full,
    backgroundColor: Colors.bg.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewIniciais: { fontSize: FontSize.sm, fontWeight: FontWeight.medium, color: Colors.gold.default },
  reviewNome:   { fontSize: FontSize.sm, fontWeight: FontWeight.medium, color: Colors.text.primary },
  reviewTempo:  { fontSize: FontSize.xs, color: Colors.text.muted },
  reviewTexto:  { fontSize: FontSize.sm, color: Colors.text.secondary, lineHeight: 20, fontStyle: 'italic' },
  reviewTag: {
    alignSelf: 'flex-start',
    marginTop: Spacing.sm,
    backgroundColor: Colors.bg.tertiary,
    borderWidth: 0.5,
    borderColor: Colors.border.default,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  reviewTagText: { fontSize: FontSize.xs, color: Colors.text.muted },

  localCard: {
    backgroundColor: Colors.bg.secondary,
    borderWidth: 0.5,
    borderColor: Colors.border.subtle,
    borderRadius: Radius.lg,
    overflow: 'hidden',
  },
  mapPlaceholder: {
    height: 100,
    backgroundColor: '#181510',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border.subtle,
  },
  mapHint:    { fontSize: FontSize.xs, color: Colors.text.disabled },
  localInfo:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.md },
  localRua:   { fontSize: FontSize.md, fontWeight: FontWeight.medium, color: Colors.text.primary },
  localBairro:{ fontSize: FontSize.xs, color: Colors.text.muted, marginTop: 2 },
  localAberto:{ fontSize: FontSize.sm, color: Colors.success, fontWeight: FontWeight.medium },
  localHrs:   { fontSize: FontSize.xs, color: Colors.text.muted, marginTop: 2 },
});
