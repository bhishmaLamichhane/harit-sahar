import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Alert, Switch, RefreshControl,
} from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import * as SecureStore from 'expo-secure-store';
import { Ionicons } from '@expo/vector-icons';
import { authApi, rewardsApi } from '../../lib/api';

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

function MenuItem({
  icon, label, value, onPress, danger, toggle, toggled,
}: {
  icon: IoniconName;
  label: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
  toggle?: boolean;
  toggled?: boolean;
}) {
  return (
    <TouchableOpacity
      style={s.menuItem}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress && !toggle}
    >
      <View style={[s.menuIconWrap, danger && s.menuIconDanger]}>
        <Ionicons name={icon} size={18} color={danger ? '#EF4444' : '#2D6A4F'} />
      </View>
      <Text style={[s.menuLabel, danger && s.menuLabelDanger]}>{label}</Text>
      <View style={{ flex: 1 }} />
      {value && <Text style={s.menuValue}>{value}</Text>}
      {toggle !== undefined && (
        <Switch
          value={toggled}
          onValueChange={onPress as any}
          trackColor={{ false: '#D1D5DB', true: '#52B788' }}
          thumbColor={toggled ? '#2D6A4F' : '#fff'}
        />
      )}
      {!toggle && onPress && (
        <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
      )}
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const { data: user, refetch: refetchUser } = useQuery({
    queryKey: ['me'],
    queryFn: () => authApi.getMe(),
  });
  const { data: rewards, refetch: refetchRewards } = useQuery({
    queryKey: ['rewards'],
    queryFn: () => rewardsApi.getBalance(),
  });

  async function onRefresh() {
    setRefreshing(true);
    await Promise.all([refetchUser(), refetchRewards()]);
    setRefreshing(false);
  }

  async function signOut() {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await SecureStore.deleteItemAsync('accessToken');
          await SecureStore.deleteItemAsync('refreshToken');
          router.replace('/(auth)/login');
        },
      },
    ]);
  }

  const u = user as any;
  const pts: number = (rewards as any)?.balance ?? 0;
  const initials = u?.name
    ? u.name.split(' ').map((w: string) => w[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <ScrollView
      style={s.root}
      contentContainerStyle={s.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#2D6A4F" />}
    >
      {/* Avatar + name */}
      <View style={s.avatar}>
        <View style={s.avatarCircle}>
          <Text style={s.avatarText}>{initials}</Text>
        </View>
        <Text style={s.userName}>{u?.name ?? 'User'}</Text>
        <Text style={s.userPhone}>{u?.phone ?? '—'}</Text>
        <View style={s.roleChip}>
          <Text style={s.roleText}>{u?.role === 'COLLECTOR' ? '🚲 Collector' : '🏠 Household'}</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={s.statsRow}>
        {[
          { label: 'Points',    value: pts.toLocaleString() },
          { label: 'Pickups',  value: u?.totalPickups ?? '—' },
          { label: 'CO₂ Saved', value: '6.1 kg' },
        ].map((stat) => (
          <View key={stat.label} style={s.statBox}>
            <Text style={s.statVal}>{stat.value}</Text>
            <Text style={s.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Account */}
      <Text style={s.groupLabel}>Account</Text>
      <View style={s.group}>
        <MenuItem icon="person-outline" label="Edit Profile" onPress={() => {}} />
        <MenuItem icon="call-outline" label="Phone Number" value={u?.phone ?? '—'} />
        <MenuItem icon="location-outline" label="Saved Addresses" onPress={() => {}} />
      </View>

      {/* Preferences */}
      <Text style={s.groupLabel}>Preferences</Text>
      <View style={s.group}>
        <MenuItem
          icon="notifications-outline"
          label="Push Notifications"
          toggle
          toggled={notifications}
          onPress={() => setNotifications(!notifications) as any}
        />
        <MenuItem icon="language-outline" label="Language" value="English" onPress={() => {}} />
      </View>

      {/* Support */}
      <Text style={s.groupLabel}>Help & Support</Text>
      <View style={s.group}>
        <MenuItem icon="help-circle-outline" label="Help Center" onPress={() => {}} />
        <MenuItem icon="document-text-outline" label="Terms of Service" onPress={() => {}} />
        <MenuItem icon="shield-checkmark-outline" label="Privacy Policy" onPress={() => {}} />
        <MenuItem icon="star-outline" label="Rate the App" onPress={() => {}} />
      </View>

      {/* Sign out */}
      <View style={[s.group, { marginTop: 8 }]}>
        <MenuItem icon="log-out-outline" label="Sign Out" onPress={signOut} danger />
      </View>

      <Text style={s.version}>Harit Sahar v1.0.0 · Made with 💚 in Kathmandu</Text>
    </ScrollView>
  );
}

const GREEN = '#2D6A4F';

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8FAF9' },
  content: { padding: 16, paddingBottom: 40 },

  avatar: { alignItems: 'center', paddingVertical: 20, marginBottom: 12 },
  avatarCircle: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: GREEN, justifyContent: 'center', alignItems: 'center', marginBottom: 10,
  },
  avatarText: { color: '#fff', fontSize: 26, fontWeight: '800' },
  userName: { fontSize: 18, fontWeight: '700', color: '#111827' },
  userPhone: { fontSize: 13, color: '#6B7280', marginTop: 2 },
  roleChip: {
    marginTop: 8, backgroundColor: '#F0F9F4', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 4, borderWidth: 1, borderColor: '#B7E4C7',
  },
  roleText: { fontSize: 12, color: GREEN, fontWeight: '600' },

  statsRow: {
    flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16,
    borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 20, overflow: 'hidden',
  },
  statBox: {
    flex: 1, alignItems: 'center', padding: 14,
    borderRightWidth: 1, borderRightColor: '#F3F4F6',
  },
  statVal: { fontSize: 18, fontWeight: '800', color: GREEN },
  statLabel: { fontSize: 11, color: '#6B7280', marginTop: 2 },

  groupLabel: { fontSize: 12, fontWeight: '700', color: '#9CA3AF', marginBottom: 6, marginLeft: 4, textTransform: 'uppercase', letterSpacing: 0.5 },
  group: {
    backgroundColor: '#fff', borderRadius: 16,
    borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 12, overflow: 'hidden',
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 14, borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  menuIconWrap: {
    width: 32, height: 32, borderRadius: 8, backgroundColor: '#F0F9F4',
    justifyContent: 'center', alignItems: 'center', marginRight: 12,
  },
  menuIconDanger: { backgroundColor: '#FEF2F2' },
  menuLabel: { fontSize: 14, color: '#111827', fontWeight: '500' },
  menuLabelDanger: { color: '#EF4444' },
  menuValue: { fontSize: 13, color: '#9CA3AF', marginRight: 6 },

  version: { textAlign: 'center', fontSize: 11, color: '#9CA3AF', marginTop: 8 },
});
