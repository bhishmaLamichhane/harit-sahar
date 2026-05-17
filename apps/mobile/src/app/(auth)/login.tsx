import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform,
  ScrollView, ActivityIndicator,
} from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { authApi } from '../../lib/api';

type Step = 'phone' | 'otp';

const G = { dark: '#1B4332', mid: '#2D6A4F', light: '#40916C', accent: '#52B788', pale: '#B7E4C7' };

const IMPACT = [
  { val: '1,200+', lbl: 'Households' },
  { val: '2,400t', lbl: 'Recycled' },
  { val: '8,200', lbl: 'kg CO₂ Saved' },
];

export default function LoginScreen() {
  const router = useRouter();
  const [step, setStep]   = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp]     = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  async function handleSendOtp() {
    if (!phone || phone.length < 10) { setError('Enter a valid 10-digit mobile number'); return; }
    setLoading(true); setError('');
    try {
      await authApi.sendOtp(phone);
      setStep('otp');
    } catch (e: any) {
      setError(e?.message ?? 'Failed to send OTP. Please try again.');
    } finally { setLoading(false); }
  }

  async function handleVerifyOtp() {
    if (!otp || otp.length !== 6) { setError('Enter the full 6-digit OTP'); return; }
    setLoading(true); setError('');
    try {
      const data: any = await authApi.verifyOtp(phone, otp);
      await SecureStore.setItemAsync('accessToken', data.accessToken);
      await SecureStore.setItemAsync('refreshToken', data.refreshToken);
      router.replace('/(tabs)');
    } catch (e: any) {
      setError(e?.message ?? 'Invalid OTP. Please try again.');
    } finally { setLoading(false); }
  }

  return (
    <KeyboardAvoidingView style={s.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

        {/* ── Hero gradient header ────────────────────────── */}
        <LinearGradient
          colors={[G.dark, G.mid, G.light]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={s.hero}
        >
          {/* Brand */}
          <View style={s.brand}>
            <View style={s.brandIcon}>
              <Text style={{ fontSize: 22 }}>🌿</Text>
            </View>
            <View>
              <Text style={s.brandName}>Harit Sahar</Text>
              <Text style={s.brandNe}>हरित शहर</Text>
            </View>
          </View>

          {/* Tagline */}
          <Text style={s.heroTagline}>कचरा → खजाना</Text>
          <Text style={s.heroSub}>Smart Waste Management for Nepal</Text>

          {/* Impact stats */}
          <View style={s.statsRow}>
            {IMPACT.map((im, i) => (
              <View key={im.lbl} style={[s.statItem, i > 0 && s.statBorder]}>
                <Text style={s.statVal}>{im.val}</Text>
                <Text style={s.statLbl}>{im.lbl}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* ── Auth card ───────────────────────────────────── */}
        <View style={s.card}>
          {/* Step dots */}
          <View style={s.stepDots}>
            <View style={[s.stepDot, step === 'phone' && s.stepDotActive, { width: step === 'phone' ? 28 : 8 }]} />
            <View style={[s.stepDot, step === 'otp'   && s.stepDotActive, { width: step === 'otp'   ? 28 : 8 }]} />
          </View>

          {step === 'phone' ? (
            <>
              <Text style={s.cardTitle}>Welcome back 👋</Text>
              <Text style={s.cardSub}>Enter your Nepal mobile number to continue</Text>

              <Text style={s.label}>Mobile Number</Text>
              <View style={s.phoneRow}>
                <View style={s.prefix}>
                  <Text style={s.prefixText}>🇳🇵</Text>
                  <Text style={s.prefixCode}>+977</Text>
                </View>
                <TextInput
                  style={s.phoneInput}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="98XXXXXXXX"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="phone-pad"
                  maxLength={10}
                  autoFocus
                />
              </View>
              <Text style={s.hint}>Format: 9XXXXXXXXX (10 digits)</Text>

              {!!error && <ErrorBanner message={error} />}

              <TouchableOpacity
                style={[s.btn, loading && s.btnDisabled]}
                onPress={handleSendOtp}
                disabled={loading}
                activeOpacity={0.88}
              >
                {loading
                  ? <ActivityIndicator color="#fff" />
                  : (
                    <View style={s.btnInner}>
                      <Text style={s.btnText}>Send OTP</Text>
                      <Ionicons name="arrow-forward" size={16} color="#fff" />
                    </View>
                  )}
              </TouchableOpacity>
            </>
          ) : (
            <>
              <TouchableOpacity
                style={s.backBtn}
                onPress={() => { setStep('phone'); setOtp(''); setError(''); }}
              >
                <Ionicons name="arrow-back" size={16} color={G.accent} />
                <Text style={s.backText}>Change number</Text>
              </TouchableOpacity>

              <Text style={s.cardTitle}>Check your phone 📱</Text>
              <Text style={s.cardSub}>
                6-digit code sent to{'\n'}
                <Text style={{ fontWeight: '800', color: G.dark }}>+977 {phone}</Text>
              </Text>

              <Text style={s.label}>Verification Code</Text>
              <TextInput
                style={s.otpInput}
                value={otp}
                onChangeText={(v) => setOtp(v.replace(/\D/g, '').slice(0, 6))}
                placeholder="• • • • • •"
                placeholderTextColor="#D1D5DB"
                keyboardType="number-pad"
                maxLength={6}
                textAlign="center"
                autoFocus
              />
              {/* Progress dots */}
              <View style={s.otpDots}>
                {[0,1,2,3,4,5].map((i) => (
                  <View key={i} style={[s.otpDot, i < otp.length && s.otpDotFilled]} />
                ))}
              </View>

              {!!error && <ErrorBanner message={error} />}

              <TouchableOpacity
                style={[s.btn, (loading || otp.length < 6) && s.btnDisabled]}
                onPress={handleVerifyOtp}
                disabled={loading || otp.length < 6}
                activeOpacity={0.88}
              >
                {loading
                  ? <ActivityIndicator color="#fff" />
                  : (
                    <View style={s.btnInner}>
                      <Ionicons name="checkmark-circle" size={18} color="#fff" />
                      <Text style={s.btnText}>Verify &amp; Sign In</Text>
                    </View>
                  )}
              </TouchableOpacity>

              <TouchableOpacity style={s.resendRow} onPress={() => authApi.sendOtp(phone)}>
                <Text style={s.resendText}>
                  Didn&apos;t receive it?{' '}
                  <Text style={s.resendLink}>Resend OTP</Text>
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        <Text style={s.footer}>
          By signing in you agree to our Terms of Service and Privacy Policy.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function ErrorBanner({ message }: { message: string }) {
  return (
    <View style={eb.wrap}>
      <Ionicons name="warning-outline" size={14} color="#B91C1C" />
      <Text style={eb.text}>{message}</Text>
    </View>
  );
}

const eb = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'flex-start', gap: 6, backgroundColor: '#FEE2E2', borderRadius: 10, padding: 10, marginBottom: 14 },
  text: { flex: 1, fontSize: 12, color: '#B91C1C', fontWeight: '500' },
});

/* ── Styles ─────────────────────────────────────────────────── */
const s = StyleSheet.create({
  root:   { flex: 1, backgroundColor: '#F8FAF9' },
  scroll: { flexGrow: 1, paddingBottom: 40 },

  hero:     { paddingTop: 60, paddingBottom: 30, paddingHorizontal: 24 },
  brand:    { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 28 },
  brandIcon:{ width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.2)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  brandName:{ color: '#fff', fontSize: 20, fontWeight: '900' },
  brandNe:  { color: G.pale, fontSize: 12, marginTop: 1 },
  heroTagline:{ color: '#fff', fontSize: 32, fontWeight: '900', letterSpacing: -0.5 },
  heroSub:    { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 4, marginBottom: 20 },
  statsRow:   { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  statItem:   { flex: 1, alignItems: 'center', paddingVertical: 12 },
  statBorder: { borderLeftWidth: 1, borderLeftColor: 'rgba(255,255,255,0.2)' },
  statVal:    { color: '#fff', fontSize: 17, fontWeight: '900' },
  statLbl:    { color: G.pale, fontSize: 10, marginTop: 2, fontWeight: '600' },

  card: { backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -14, padding: 24, flex: 1, shadowColor: '#000', shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 4 },

  stepDots: { flexDirection: 'row', gap: 6, justifyContent: 'center', marginBottom: 24 },
  stepDot:  { height: 6, borderRadius: 3, backgroundColor: '#E5E7EB', transition: 'all 0.3s' } as any,
  stepDotActive: { backgroundColor: G.mid },

  cardTitle: { fontSize: 22, fontWeight: '900', color: '#111827', marginBottom: 4 },
  cardSub:   { fontSize: 13, color: '#6B7280', marginBottom: 22, lineHeight: 19 },
  label:     { fontSize: 13, fontWeight: '700', color: '#374151', marginBottom: 6 },

  phoneRow:  { flexDirection: 'row', marginBottom: 6 },
  prefix:    { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#F0F9F4', borderWidth: 1, borderColor: '#D1FAE5', borderTopLeftRadius: 14, borderBottomLeftRadius: 14, paddingHorizontal: 12 },
  prefixText:{ fontSize: 16 },
  prefixCode:{ fontSize: 14, fontWeight: '700', color: G.mid },
  phoneInput:{ flex: 1, borderWidth: 1, borderColor: '#E5E7EB', borderTopRightRadius: 14, borderBottomRightRadius: 14, paddingHorizontal: 14, paddingVertical: 13, fontSize: 16, color: '#111827', backgroundColor: '#fff' },
  hint:      { fontSize: 11, color: '#9CA3AF', marginBottom: 18 },

  otpInput:  { borderWidth: 2, borderColor: '#E5E7EB', borderRadius: 16, paddingVertical: 16, fontSize: 32, letterSpacing: 14, color: '#111827', marginBottom: 10, backgroundColor: '#FAFAFA' },
  otpDots:   { flexDirection: 'row', justifyContent: 'center', gap: 6, marginBottom: 20 },
  otpDot:    { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E5E7EB' },
  otpDotFilled: { backgroundColor: G.mid, transform: [{ scale: 1.25 }] },

  btn:       { backgroundColor: G.mid, borderRadius: 16, paddingVertical: 15, alignItems: 'center', justifyContent: 'center', shadowColor: G.mid, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 4 },
  btnDisabled: { opacity: 0.5 },
  btnInner:  { flexDirection: 'row', alignItems: 'center', gap: 8 },
  btnText:   { color: '#fff', fontSize: 15, fontWeight: '800' },

  backBtn:   { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 18 },
  backText:  { fontSize: 13, color: G.accent, fontWeight: '700' },

  resendRow: { marginTop: 18, alignItems: 'center' },
  resendText:{ fontSize: 12, color: '#9CA3AF' },
  resendLink:{ color: G.accent, fontWeight: '700' },

  footer: { textAlign: 'center', fontSize: 10, color: '#9CA3AF', marginTop: 20, paddingHorizontal: 24, lineHeight: 16 },
});
