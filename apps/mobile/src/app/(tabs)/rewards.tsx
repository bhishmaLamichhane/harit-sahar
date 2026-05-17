import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Modal, Alert, ActivityIndicator,
  RefreshControl, Dimensions,
} from 'react-native';
import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { rewardsApi } from '../../lib/api';

const { width: W } = Dimensions.get('window');
const G = { dark: '#1B4332', mid: '#2D6A4F', light: '#40916C', accent: '#52B788', pale: '#B7E4C7' };

/* ── Data ─────────────────────────────────────────────────── */
const CATALOGUE = [
  { id: 'r1', icon: '💵', label: 'Cash Back',      ne: 'नगद फिर्ता',     pts: 500, value: 'NPR 50',  color: '#059669', bg: '#D1FAE5' },
  { id: 'r2', icon: '⚡', label: 'Utility Credit', ne: 'बिजुली क्रेडिट',  pts: 300, value: 'NPR 30',  color: '#2563EB', bg: '#DBEAFE' },
  { id: 'r3', icon: '📅', label: 'Free Pickup',    ne: 'नि:शुल्क पिकअप',  pts: 200, value: '1 Pickup', color: G.mid,    bg: '#F0F9F4' },
  { id: 'r4', icon: '🌳', label: 'Plant a Tree',   ne: 'रुख लगाउनुस्',    pts: 100, value: '1 Sapling', color: '#D97706', bg: '#FEF3C7' },
];

const TIERS = [
  { name: 'Seedling', icon: '🌱', min: 0,    max: 499,      color: '#6B7280', bg: '#F3F4F6', grad: ['#9CA3AF','#6B7280'] as const },
  { name: 'Leaf',     icon: '🍃', min: 500,  max: 1499,     color: '#059669', bg: '#D1FAE5', grad: ['#6EE7B7','#059669'] as const },
  { name: 'Tree',     icon: '🌲', min: 1500, max: 3999,     color: G.mid,     bg: '#B7E4C7', grad: ['#52B788', G.mid] as const },
  { name: 'Forest',   icon: '🏔', min: 4000, max: Infinity, color: G.dark,    bg: '#A7F3D0', grad: ['#40916C', G.dark] as const },
];

const EARN_RULES = [
  { icon: '📅', action: 'Complete a pickup',  pts: '+10 pts', color: G.mid },
  { icon: '🌿', action: 'Recycle 1 kg organic', pts: '+5 pts', color: '#059669' },
  { icon: '♻️', action: 'Recycle 1 kg plastic', pts: '+8 pts', color: '#2563EB' },
  { icon: '📄', action: 'Recycle 1 kg paper',   pts: '+4 pts', color: '#D97706' },
];

function getTier(pts: number) {
  return TIERS.find((t) => pts >= t.min && pts <= t.max) ?? TIERS[0];
}

/* ── Component ─────────────────────────────────────────────── */
export default function RewardsScreen() {
  const qc = useQueryClient();
  const [selected, setSelected] = useState<typeof CATALOGUE[0] | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const { data, refetch } = useQuery({ queryKey: ['rewards'], queryFn: () => rewardsApi.getBalance() });

  const mut = useMutation({
    mutationFn: (id: string) => rewardsApi.redeem(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['rewards'] });
      setSelected(null);
      Alert.alert('🎉 Redeemed!', 'Your reward has been processed.');
    },
    onError: () => Alert.alert('Error', 'Redemption failed. Please try again.'),
  });

  async function onRefresh() {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }

  const pts: number = (data as any)?.balance ?? 0;
  const tier   = getTier(pts);
  const tierIdx = TIERS.indexOf(tier);
  const nextTier = TIERS[tierIdx + 1];
  const pct = nextTier ? Math.min(100, ((pts - tier.min) / (nextTier.min - tier.min)) * 100) : 100;

  return (
    <ScrollView
      style={s.root}
      contentContainerStyle={s.content}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={G.mid} />}
    >
      {/* ── Hero ────────────────────────────────────────────── */}
      <LinearGradient
        colors={tier.grad}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={s.hero}
      >
        <View style={s.heroTop}>
          <View>
            <Text style={s.heroTopLabel}>Your Balance</Text>
            <Text style={s.heroPoints}>{pts.toLocaleString()}</Text>
            <Text style={s.heroPtsSub}>reward points</Text>
          </View>
          <View style={s.tierBadge}>
            <Text style={s.tierIcon}>{tier.icon}</Text>
            <Text style={s.tierName}>{tier.name}</Text>
            <Text style={s.tierLevel}>Level {tierIdx + 1}</Text>
          </View>
        </View>

        {nextTier ? (
          <View style={s.progressSection}>
            <View style={s.progressLabels}>
              <Text style={s.progressLbl}>{pts.toLocaleString()} pts</Text>
              <Text style={s.progressLbl}>{nextTier.icon} {nextTier.name} at {nextTier.min.toLocaleString()}</Text>
            </View>
            <View style={s.progressTrack}>
              <View style={[s.progressFill, { width: `${pct}%` as any }]} />
            </View>
            <Text style={s.progressHint}>{(nextTier.min - pts).toLocaleString()} pts to {nextTier.name}</Text>
          </View>
        ) : (
          <View style={s.maxBadge}>
            <Ionicons name="trophy" size={16} color="#F59E0B" />
            <Text style={s.maxText}>Maximum tier — Forest! 🏆</Text>
          </View>
        )}
      </LinearGradient>

      {/* ── How to earn ─────────────────────────────────────── */}
      <View style={s.card}>
        <Text style={s.cardTitle}>How to Earn Points</Text>
        {EARN_RULES.map((r) => (
          <View key={r.action} style={s.earnRow}>
            <Text style={{ fontSize: 18, marginRight: 10 }}>{r.icon}</Text>
            <Text style={s.earnAction}>{r.action}</Text>
            <View style={[s.earnBadge, { backgroundColor: r.color + '18' }]}>
              <Text style={[s.earnPts, { color: r.color }]}>{r.pts}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* ── Redemption catalogue ────────────────────────────── */}
      <Text style={s.sectionTitle}>Redeem Rewards</Text>
      <View style={s.redeemGrid}>
        {CATALOGUE.map((r) => {
          const canRedeem = pts >= r.pts;
          return (
            <TouchableOpacity
              key={r.id}
              style={[s.redeemCard, { borderColor: canRedeem ? r.color + '40' : '#E5E7EB' }, !canRedeem && s.redeemDisabled]}
              onPress={() => canRedeem && setSelected(r)}
              activeOpacity={canRedeem ? 0.8 : 1}
            >
              <View style={[s.redeemIconWrap, { backgroundColor: r.bg }]}>
                <Text style={{ fontSize: 28 }}>{r.icon}</Text>
              </View>
              <Text style={s.redeemLabel}>{r.label}</Text>
              <Text style={s.redeemNe}>{r.ne}</Text>
              <Text style={[s.redeemValue, { color: r.color }]}>{r.value}</Text>
              <View style={[s.ptsBadge, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="star" size={9} color="#D97706" />
                <Text style={s.ptsBadgeText}>{r.pts} pts</Text>
              </View>
              {!canRedeem && (
                <Text style={s.needMore}>Need {(r.pts - pts).toLocaleString()} more</Text>
              )}
              {canRedeem && (
                <View style={[s.redeemArrow, { backgroundColor: r.color }]}>
                  <Ionicons name="arrow-forward" size={12} color="#fff" />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ── Confirm modal ───────────────────────────────────── */}
      <Modal visible={!!selected} transparent animationType="slide">
        <View style={s.overlay}>
          <View style={s.modal}>
            {selected && (
              <>
                <View style={[s.modalIconWrap, { backgroundColor: selected.bg }]}>
                  <Text style={{ fontSize: 44 }}>{selected.icon}</Text>
                </View>
                <Text style={s.modalTitle}>{selected.label}</Text>
                <Text style={s.modalSub}>
                  Redeem for <Text style={{ fontWeight: '800', color: selected.color }}>{selected.value}</Text>
                  {'\n'}using <Text style={{ fontWeight: '800', color: '#D97706' }}>{selected.pts} points</Text>?
                </Text>
                <Text style={s.modalBalance}>
                  After: {(pts - selected.pts).toLocaleString()} pts remaining
                </Text>
                <View style={s.modalBtns}>
                  <TouchableOpacity style={s.modalCancelBtn} onPress={() => setSelected(null)}>
                    <Text style={s.modalCancelText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[s.modalConfirmBtn, { backgroundColor: selected.color }]}
                    onPress={() => mut.mutate(selected.id)}
                    disabled={mut.isPending}
                  >
                    {mut.isPending
                      ? <ActivityIndicator color="#fff" size="small" />
                      : <Text style={s.modalConfirmText}>Confirm Redeem</Text>}
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

/* ── Styles ─────────────────────────────────────────────────── */
const CARD_W = (W - 48) / 2;

const s = StyleSheet.create({
  root:    { flex: 1, backgroundColor: '#F8FAF9' },
  content: { padding: 16, paddingBottom: 100 },

  hero:    { borderRadius: 24, padding: 20, marginBottom: 16, shadowColor: G.dark, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 14, elevation: 8 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  heroTopLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: '600', marginBottom: 4 },
  heroPoints: { color: '#fff', fontSize: 48, fontWeight: '900', letterSpacing: -1.5 },
  heroPtsSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },
  tierBadge: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 16, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)' },
  tierIcon:  { fontSize: 24, marginBottom: 2 },
  tierName:  { color: '#fff', fontWeight: '800', fontSize: 13 },
  tierLevel: { color: 'rgba(255,255,255,0.7)', fontSize: 9, marginTop: 1, fontWeight: '600', letterSpacing: 0.5 },
  progressSection: {},
  progressLabels:  { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLbl:     { color: 'rgba(255,255,255,0.75)', fontSize: 11 },
  progressTrack:   { height: 6, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 3, overflow: 'hidden' },
  progressFill:    { height: 6, backgroundColor: 'rgba(255,255,255,0.8)', borderRadius: 3 },
  progressHint:    { color: 'rgba(255,255,255,0.6)', fontSize: 10, marginTop: 5, textAlign: 'right' },
  maxBadge:        { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  maxText:         { color: '#F59E0B', fontWeight: '700', fontSize: 13 },

  card:      { backgroundColor: '#fff', borderRadius: 20, padding: 16, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  cardTitle: { fontSize: 14, fontWeight: '800', color: '#111827', marginBottom: 12 },
  earnRow:   { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  earnAction:{ flex: 1, fontSize: 13, color: '#374151', fontWeight: '500' },
  earnBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20 },
  earnPts:   { fontSize: 12, fontWeight: '800' },

  sectionTitle: { fontSize: 15, fontWeight: '800', color: '#111827', marginBottom: 12 },
  redeemGrid:   { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  redeemCard:   { width: CARD_W, backgroundColor: '#fff', borderRadius: 20, padding: 14, borderWidth: 1.5, alignItems: 'center', position: 'relative', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  redeemDisabled: { opacity: 0.5 },
  redeemIconWrap: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  redeemLabel:  { fontSize: 13, fontWeight: '800', color: '#111827', textAlign: 'center' },
  redeemNe:     { fontSize: 9, color: '#9CA3AF', marginTop: 1, textAlign: 'center' },
  redeemValue:  { fontSize: 12, fontWeight: '700', marginTop: 5 },
  ptsBadge:     { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20, marginTop: 8 },
  ptsBadgeText: { fontSize: 10, color: '#92400E', fontWeight: '800' },
  needMore:     { fontSize: 9, color: '#EF4444', marginTop: 4, textAlign: 'center', fontWeight: '600' },
  redeemArrow:  { position: 'absolute', top: 10, right: 10, width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },

  overlay:  { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modal:    { backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 28, alignItems: 'center' },
  modalIconWrap: { width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  modalTitle:    { fontSize: 20, fontWeight: '800', color: '#111827', marginBottom: 6, textAlign: 'center' },
  modalSub:      { fontSize: 14, color: '#6B7280', textAlign: 'center', lineHeight: 22, marginBottom: 8 },
  modalBalance:  { fontSize: 12, color: '#9CA3AF', marginBottom: 20 },
  modalBtns:     { flexDirection: 'row', gap: 10, width: '100%' },
  modalCancelBtn:{ flex: 1, borderWidth: 2, borderColor: '#E5E7EB', borderRadius: 14, paddingVertical: 13, alignItems: 'center' },
  modalCancelText: { color: '#374151', fontWeight: '700', fontSize: 14 },
  modalConfirmBtn: { flex: 1.5, borderRadius: 14, paddingVertical: 13, alignItems: 'center' },
  modalConfirmText: { color: '#fff', fontWeight: '800', fontSize: 14 },
});
