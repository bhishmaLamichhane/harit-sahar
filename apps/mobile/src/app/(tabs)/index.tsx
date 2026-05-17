import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, RefreshControl, Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { authApi, pickupsApi, rewardsApi } from '../../lib/api';

const { width: SCREEN_W } = Dimensions.get('window');

/* ── Constants ─────────────────────────────────────────────── */
const G = { dark: '#1B4332', mid: '#2D6A4F', light: '#40916C', accent: '#52B788', pale: '#B7E4C7' };

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string; dot: string }> = {
  PENDING:            { label: 'Pending',    bg: '#FEF3C7', text: '#92400E', dot: '#F59E0B' },
  ASSIGNED:           { label: 'Assigned',   bg: '#DBEAFE', text: '#1E40AF', dot: '#3B82F6' },
  COLLECTOR_EN_ROUTE: { label: 'On the Way', bg: '#EDE9FE', text: '#5B21B6', dot: '#8B5CF6' },
  ARRIVED:            { label: 'Arrived',    bg: '#F3E8FF', text: '#6B21A8', dot: '#A855F7' },
  COMPLETED:          { label: 'Completed',  bg: '#D1FAE5', text: '#065F46', dot: '#10B981' },
  CANCELLED:          { label: 'Cancelled',  bg: '#FEE2E2', text: '#991B1B', dot: '#EF4444' },
};

const WASTE_ICON: Record<string, string> = {
  ORGANIC: '🌿', PLASTIC: '♻️', PAPER: '📄',
  HAZARDOUS: '⚠️', METAL: '🔩', MIXED: '🗑️',
  GLASS: '🫙', ELECTRONIC: '💻',
};

const QUICK = [
  { icon: 'add-circle-outline' as const, label: 'Request\nPickup',   ne: 'पिकअप', route: '/(tabs)/pickup', bg: '#F0F9F4', color: G.mid },
  { icon: 'book-outline' as const,       label: 'Waste\nGuide',      ne: 'गाइड',  route: '/guide',          bg: '#F5F3FF', color: '#6D28D9' },
  { icon: 'storefront-outline' as const, label: 'Market\nplace',     ne: 'बजार',  route: '/marketplace',    bg: '#EFF6FF', color: '#1D4ED8' },
  { icon: 'location-outline' as const,   label: 'Track\nCollector',  ne: 'ट्र्याक', route: '/track',         bg: '#FFF7ED', color: '#C2410C' },
];

const KPI_CARDS = [
  { icon: 'star',      label: 'Points',    sub: 'balance',  color: '#F59E0B', bg: '#FFFBEB', key: 'pts' },
  { icon: 'refresh',   label: 'Pickups',   sub: 'this month', color: G.mid,   bg: '#F0F9F4', key: 'pick' },
  { icon: 'leaf',      label: 'CO₂ Saved', sub: 'kg equiv.', color: '#10B981', bg: '#ECFDF5', key: 'co2' },
  { icon: 'cube',      label: 'Recycled',  sub: 'kg total',  color: '#3B82F6', bg: '#EFF6FF', key: 'rec' },
];

/* ── Component ─────────────────────────────────────────────── */
export default function HomeScreen() {
  const router = useRouter();

  const { data: user, refetch: refetchUser } = useQuery({ queryKey: ['me'], queryFn: () => authApi.getMe() });
  const { data: rewards, refetch: refetchRewards } = useQuery({ queryKey: ['rewards'], queryFn: () => rewardsApi.getBalance() });
  const { data: pickupsData, isLoading, refetch: refetchPickups } = useQuery({ queryKey: ['pickups'], queryFn: () => pickupsApi.list({ limit: 5 }) });

  const [refreshing, setRefreshing] = useState(false);
  async function onRefresh() {
    setRefreshing(true);
    await Promise.all([refetchUser(), refetchRewards(), refetchPickups()]);
    setRefreshing(false);
  }

  const pts: number   = (rewards as any)?.balance ?? 0;
  const pickups: any[] = (pickupsData as any)?.data ?? [];
  const completed      = pickups.filter(p => p.status === 'COMPLETED').length;

  const kpiVals: Record<string, string> = {
    pts:  pts.toLocaleString(),
    pick: (pickupsData as any)?.total?.toString() ?? '0',
    co2:  '6.1',
    rec:  '12.3',
  };

  return (
    <ScrollView
      style={s.root}
      contentContainerStyle={s.content}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={G.mid} colors={[G.mid]} />
      }
    >
      {/* Greeting */}
      <View style={s.greeting}>
        <View>
          <Text style={s.greetName}>नमस्ते, {(user as any)?.name ?? 'Friend'} 🌿</Text>
          <Text style={s.greetSub}>Your recycling overview</Text>
        </View>
        <TouchableOpacity style={s.notifBtn}>
          <Ionicons name="notifications-outline" size={22} color={G.mid} />
          <View style={s.notifDot} />
        </TouchableOpacity>
      </View>

      {/* Hero card */}
      <LinearGradient
        colors={[G.dark, G.mid, G.light]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={s.heroCard}
      >
        {/* Dot pattern overlay */}
        <View style={s.dotsOverlay} />

        <View style={s.heroBody}>
          <View>
            <Text style={s.heroLabel}>Points Balance</Text>
            <Text style={s.heroPts}>{pts.toLocaleString()}</Text>
            <Text style={s.heroStar}>🌟 green points</Text>
          </View>
          <TouchableOpacity
            style={s.redeemBtn}
            onPress={() => router.push('/(tabs)/rewards')}
            activeOpacity={0.85}
          >
            <Text style={s.redeemText}>Redeem</Text>
            <Ionicons name="arrow-forward" size={12} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View style={s.heroDivider} />

        {/* Stats row */}
        <View style={s.heroStats}>
          {[
            { val: completed.toString(), lbl: 'Completed' },
            { val: pickups.filter(p => p.status === 'PENDING').length.toString(), lbl: 'Pending' },
            { val: '6.1 kg', lbl: 'CO₂ Saved' },
          ].map((st, i) => (
            <React.Fragment key={st.lbl}>
              {i > 0 && <View style={s.statSep} />}
              <View style={s.heroStat}>
                <Text style={s.heroStatVal}>{st.val}</Text>
                <Text style={s.heroStatLbl}>{st.lbl}</Text>
              </View>
            </React.Fragment>
          ))}
        </View>

        {/* Monthly goal bar */}
        <View style={{ marginTop: 14 }}>
          <View style={s.goalRow}>
            <Text style={s.goalLabel}>Monthly Goal</Text>
            <Text style={s.goalVal}>12.3 / 20 kg</Text>
          </View>
          <View style={s.goalTrack}>
            <View style={[s.goalFill, { width: '62%' }]} />
          </View>
        </View>
      </LinearGradient>

      {/* KPI mini cards */}
      <View style={s.kpiGrid}>
        {KPI_CARDS.map((k) => (
          <View key={k.key} style={[s.kpiCard, { backgroundColor: k.bg }]}>
            <View style={[s.kpiIcon, { backgroundColor: k.color + '20' }]}>
              <Ionicons name={k.icon as any} size={18} color={k.color} />
            </View>
            <Text style={[s.kpiVal, { color: k.color }]}>{kpiVals[k.key]}</Text>
            <Text style={s.kpiLabel}>{k.label}</Text>
            <Text style={s.kpiSub}>{k.sub}</Text>
          </View>
        ))}
      </View>

      {/* Quick actions */}
      <View style={s.sectionRow}>
        <Text style={s.sectionTitle}>Quick Actions</Text>
      </View>
      <View style={s.quickGrid}>
        {QUICK.map((q) => (
          <TouchableOpacity
            key={q.route}
            style={[s.quickCard, { backgroundColor: q.bg }]}
            onPress={() => router.push(q.route as any)}
            activeOpacity={0.8}
          >
            <View style={[s.quickIcon, { backgroundColor: q.color + '15' }]}>
              <Ionicons name={q.icon} size={22} color={q.color} />
            </View>
            <Text style={[s.quickLabel, { color: q.color }]}>{q.label}</Text>
            <Text style={s.quickNe}>{q.ne}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Recent pickups */}
      <View style={[s.sectionRow, { marginTop: 8 }]}>
        <Text style={s.sectionTitle}>Recent Pickups</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/pickup')}>
          <Text style={s.seeAll}>See all →</Text>
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <View style={s.emptyCard}>
          <Text style={s.emptyText}>Loading pickups...</Text>
        </View>
      ) : pickups.length === 0 ? (
        <View style={s.emptyCard}>
          <View style={s.emptyIcon}>
            <Ionicons name="refresh-outline" size={32} color={G.light} />
          </View>
          <Text style={s.emptyTitle}>No pickups yet</Text>
          <Text style={s.emptySub}>Request your first waste pickup and start earning rewards!</Text>
          <TouchableOpacity style={s.emptyBtn} onPress={() => router.push('/(tabs)/pickup')}>
            <Text style={s.emptyBtnText}>Request Pickup 🌱</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={s.pickupCard}>
          {pickups.map((p: any, i: number) => {
            const cfg = STATUS_CONFIG[p.status] ?? { label: p.status, bg: '#F3F4F6', text: '#374151', dot: '#9CA3AF' };
            return (
              <View key={p.id} style={[s.pickupRow, i < pickups.length - 1 && s.pickupBorder]}>
                <View style={s.pickupIconWrap}>
                  <Text style={{ fontSize: 20 }}>{WASTE_ICON[p.wasteCategories?.[0]] ?? '🗑️'}</Text>
                </View>
                <View style={s.pickupInfo}>
                  <Text style={s.pickupAddr} numberOfLines={1}>{p.address}</Text>
                  <Text style={s.pickupMeta}>
                    {p.wasteCategories?.join(', ')} · {new Date(p.createdAt).toLocaleDateString('en-NP', { day: 'numeric', month: 'short' })}
                  </Text>
                </View>
                <View style={[s.statusBadge, { backgroundColor: cfg.bg }]}>
                  <View style={[s.statusDot, { backgroundColor: cfg.dot }]} />
                  <Text style={[s.statusText, { color: cfg.text }]}>{cfg.label}</Text>
                </View>
              </View>
            );
          })}
        </View>
      )}

      {/* Tip */}
      <View style={s.tipCard}>
        <View style={s.tipHeader}>
          <Text style={{ fontSize: 16 }}>💡</Text>
          <Text style={s.tipTitle}>Tip of the Day</Text>
        </View>
        <Text style={s.tipText}>Rinse plastic bottles before recycling. Contaminated plastics often end up in landfills.</Text>
      </View>
    </ScrollView>
  );
}

/* ── Styles ─────────────────────────────────────────────────── */
const CARD_W = (SCREEN_W - 48) / 2;

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8FAF9' },
  content: { padding: 16, paddingBottom: 100 },

  greeting: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  greetName: { fontSize: 18, fontWeight: '800', color: G.dark },
  greetSub:  { fontSize: 12, color: '#6B7280', marginTop: 2 },
  notifBtn:  { width: 40, height: 40, borderRadius: 12, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', position: 'relative', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  notifDot:  { position: 'absolute', top: 8, right: 8, width: 8, height: 8, borderRadius: 4, backgroundColor: '#EF4444', borderWidth: 1.5, borderColor: '#fff' },

  heroCard: { borderRadius: 24, padding: 20, marginBottom: 16, overflow: 'hidden', shadowColor: G.dark, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 16, elevation: 8 },
  dotsOverlay: { position: 'absolute', inset: 0, opacity: 0.05 },
  heroBody:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  heroLabel: { color: G.pale, fontSize: 12, fontWeight: '600', marginBottom: 4 },
  heroPts:   { color: '#fff', fontSize: 44, fontWeight: '900', letterSpacing: -1 },
  heroStar:  { color: '#74C69D', fontSize: 12, marginTop: 2 },
  redeemBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.2)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', paddingHorizontal: 14, paddingVertical: 9, borderRadius: 14 },
  redeemText:{ color: '#fff', fontWeight: '700', fontSize: 13 },
  heroDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.15)', marginVertical: 14 },
  heroStats: { flexDirection: 'row' },
  statSep:   { width: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginHorizontal: 12 },
  heroStat:  { flex: 1, alignItems: 'center' },
  heroStatVal: { color: '#fff', fontSize: 18, fontWeight: '800' },
  heroStatLbl: { color: G.pale, fontSize: 10, marginTop: 2, fontWeight: '600' },
  goalRow:   { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  goalLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 11 },
  goalVal:   { color: '#fff', fontSize: 11, fontWeight: '700' },
  goalTrack: { height: 5, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 3, overflow: 'hidden' },
  goalFill:  { height: 5, backgroundColor: G.accent, borderRadius: 3 },

  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  kpiCard: { width: CARD_W, borderRadius: 16, padding: 14 },
  kpiIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  kpiVal:  { fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
  kpiLabel:{ fontSize: 12, fontWeight: '700', color: '#374151', marginTop: 2 },
  kpiSub:  { fontSize: 10, color: '#9CA3AF', marginTop: 1 },

  sectionRow:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: '#111827' },
  seeAll:       { fontSize: 13, color: G.accent, fontWeight: '700' },

  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  quickCard: { width: CARD_W, borderRadius: 16, padding: 14 },
  quickIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  quickLabel:{ fontSize: 12, fontWeight: '800', lineHeight: 17 },
  quickNe:   { fontSize: 9, color: '#9CA3AF', marginTop: 2 },

  pickupCard: { backgroundColor: '#fff', borderRadius: 20, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  pickupRow:  { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 13 },
  pickupBorder: { borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  pickupIconWrap: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#F0F9F4', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  pickupInfo: { flex: 1, marginRight: 8 },
  pickupAddr: { fontSize: 13, fontWeight: '700', color: '#111827' },
  pickupMeta: { fontSize: 10, color: '#9CA3AF', marginTop: 2 },
  statusBadge:{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 20 },
  statusDot:  { width: 5, height: 5, borderRadius: 3 },
  statusText: { fontSize: 10, fontWeight: '700' },

  emptyCard:  { backgroundColor: '#fff', borderRadius: 20, padding: 28, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  emptyIcon:  { width: 64, height: 64, borderRadius: 20, backgroundColor: '#F0F9F4', alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  emptyTitle: { fontSize: 16, fontWeight: '800', color: '#111827', marginBottom: 4 },
  emptySub:   { fontSize: 12, color: '#9CA3AF', textAlign: 'center', lineHeight: 18, maxWidth: 220 },
  emptyBtn:   { marginTop: 14, backgroundColor: G.mid, borderRadius: 14, paddingHorizontal: 20, paddingVertical: 11 },
  emptyBtnText: { color: '#fff', fontWeight: '800', fontSize: 13 },

  tipCard:    { backgroundColor: '#F0F9F4', borderRadius: 16, padding: 14, marginTop: 14, borderWidth: 1, borderColor: '#D8F0E3' },
  tipHeader:  { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  tipTitle:   { fontSize: 12, fontWeight: '800', color: G.mid, textTransform: 'uppercase', letterSpacing: 0.5 },
  tipText:    { fontSize: 12, color: '#374151', lineHeight: 18 },
});
