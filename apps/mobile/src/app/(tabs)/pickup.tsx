import {
  View, Text, ScrollView, TouchableOpacity, TextInput,
  StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { pickupsApi } from '../../lib/api';

const CATS = [
  { id: 'ORGANIC',   icon: '🌿', label: 'Organic',   ne: 'जैविक' },
  { id: 'PLASTIC',   icon: '♻️', label: 'Plastic',   ne: 'प्लास्टिक' },
  { id: 'PAPER',     icon: '📄', label: 'Paper',     ne: 'कागज' },
  { id: 'METAL',     icon: '🔩', label: 'Metal',     ne: 'धातु' },
  { id: 'HAZARDOUS', icon: '⚠️', label: 'Hazardous', ne: 'खतरनाक' },
  { id: 'MIXED',     icon: '🗑️', label: 'Mixed',     ne: 'मिश्रित' },
];

const SLOTS = [
  { id: 'morning',   label: 'Morning',   time: '7 – 10 AM' },
  { id: 'afternoon', label: 'Afternoon', time: '11 AM – 2 PM' },
  { id: 'evening',   label: 'Evening',   time: '3 – 6 PM' },
];

export default function PickupScreen() {
  const [cats, setCats] = useState<string[]>([]);
  const [address, setAddress] = useState('');
  const [ward, setWard] = useState('');
  const [notes, setNotes] = useState('');
  const [slot, setSlot] = useState('');

  const mut = useMutation({
    mutationFn: (data: any) => pickupsApi.create(data),
    onSuccess: () => {
      Alert.alert(
        '✅ Pickup Requested!',
        'We\'ve received your request. A collector will be assigned shortly.',
        [{ text: 'OK', onPress: reset }],
      );
    },
    onError: () => Alert.alert('Error', 'Failed to submit request. Please try again.'),
  });

  function toggle(id: string) {
    setCats((prev) => prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]);
  }

  function reset() {
    setCats([]); setAddress(''); setWard(''); setNotes(''); setSlot('');
  }

  function submit() {
    if (cats.length === 0) { Alert.alert('Select Categories', 'Please select at least one waste category.'); return; }
    if (!address.trim()) { Alert.alert('Enter Address', 'Please enter your pickup address.'); return; }
    mut.mutate({ wasteCategories: cats, address, ward: ward || undefined, notes, timeSlot: slot });
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={s.root} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">

        {/* Categories */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Waste Categories</Text>
          <Text style={s.sectionSub}>Select all that apply</Text>
          <View style={s.catGrid}>
            {CATS.map((c) => {
              const active = cats.includes(c.id);
              return (
                <TouchableOpacity
                  key={c.id}
                  style={[s.catCard, active && s.catCardActive]}
                  onPress={() => toggle(c.id)}
                  activeOpacity={0.8}
                >
                  <Text style={{ fontSize: 26, marginBottom: 4 }}>{c.icon}</Text>
                  <Text style={[s.catLabel, active && s.catLabelActive]}>{c.label}</Text>
                  <Text style={s.catNe}>{c.ne}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Address */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Pickup Location</Text>
          <Text style={s.label}>Address *</Text>
          <View style={s.inputRow}>
            <Ionicons name="location-outline" size={18} color="#9CA3AF" style={s.inputIcon} />
            <TextInput
              style={s.input}
              value={address}
              onChangeText={setAddress}
              placeholder="e.g. Baneshwor, House No. 12"
              placeholderTextColor="#9CA3AF"
            />
          </View>
          <Text style={[s.label, { marginTop: 12 }]}>Ward Number</Text>
          <View style={s.inputRow}>
            <Ionicons name="map-outline" size={18} color="#9CA3AF" style={s.inputIcon} />
            <TextInput
              style={s.input}
              value={ward}
              onChangeText={setWard}
              placeholder="e.g. 17"
              placeholderTextColor="#9CA3AF"
              keyboardType="number-pad"
            />
          </View>
        </View>

        {/* Time slot */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Preferred Time Slot</Text>
          <View style={s.slotRow}>
            {SLOTS.map((sl) => (
              <TouchableOpacity
                key={sl.id}
                style={[s.slotCard, slot === sl.id && s.slotCardActive]}
                onPress={() => setSlot(sl.id)}
                activeOpacity={0.8}
              >
                <Text style={[s.slotLabel, slot === sl.id && s.slotLabelActive]}>{sl.label}</Text>
                <Text style={[s.slotTime, slot === sl.id && { color: '#2D6A4F' }]}>{sl.time}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Notes */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Notes</Text>
          <TextInput
            style={[s.input, s.textarea]}
            value={notes}
            onChangeText={setNotes}
            placeholder="Any special instructions for the collector..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={3}
          />
        </View>

        <TouchableOpacity
          style={[s.submitBtn, (mut.isPending || !address || cats.length === 0) && s.submitDisabled]}
          onPress={submit}
          disabled={mut.isPending || !address || cats.length === 0}
          activeOpacity={0.85}
        >
          {mut.isPending
            ? <ActivityIndicator color="#fff" />
            : (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Ionicons name="calendar" size={18} color="#fff" />
                <Text style={s.submitText}>Submit Pickup Request</Text>
              </View>
            )
          }
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const GREEN = '#2D6A4F';

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8FAF9' },
  content: { padding: 16, paddingBottom: 40 },
  section: {
    backgroundColor: '#fff', borderRadius: 16, padding: 16,
    marginBottom: 12, borderWidth: 1, borderColor: '#E5E7EB',
  },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 2 },
  sectionSub: { fontSize: 12, color: '#9CA3AF', marginBottom: 12 },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  catCard: {
    width: '30%', alignItems: 'center', padding: 10, borderRadius: 12,
    borderWidth: 1.5, borderColor: '#E5E7EB', backgroundColor: '#F9FAFB',
  },
  catCardActive: { borderColor: GREEN, backgroundColor: '#F0F9F4' },
  catLabel: { fontSize: 11, fontWeight: '600', color: '#374151', textAlign: 'center' },
  catLabelActive: { color: GREEN },
  catNe: { fontSize: 9, color: '#9CA3AF', marginTop: 1, textAlign: 'center' },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 12,
    backgroundColor: '#fff', paddingHorizontal: 12,
  },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, paddingVertical: 11, fontSize: 14, color: '#111827' },
  textarea: {
    borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 12, padding: 12,
    height: 80, textAlignVertical: 'top',
  },
  slotRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  slotCard: {
    flex: 1, alignItems: 'center', padding: 10, borderRadius: 12,
    borderWidth: 1.5, borderColor: '#E5E7EB',
  },
  slotCardActive: { borderColor: GREEN, backgroundColor: '#F0F9F4' },
  slotLabel: { fontSize: 12, fontWeight: '700', color: '#374151' },
  slotLabelActive: { color: GREEN },
  slotTime: { fontSize: 10, color: '#9CA3AF', marginTop: 2 },
  submitBtn: {
    backgroundColor: GREEN, borderRadius: 14, padding: 16,
    alignItems: 'center', marginTop: 8,
    shadowColor: GREEN, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
  },
  submitDisabled: { opacity: 0.5 },
  submitText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
