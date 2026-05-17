'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { authApi } from '@/lib/api';

type Step = 'phone' | 'otp';

function LeafDecoration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="currentColor">
      <path d="M40 4C20 4 8 22 8 40c0 8 3 20 12 28 4-12 12-22 20-28-8 8-14 18-16 30 4 2 8 2 12 2 20 0 36-16 36-36S60 4 40 4z" />
    </svg>
  );
}

const impactStats = [
  { value: '1,200+', label: 'Households', icon: '🏘️' },
  { value: '2,400t', label: 'Recycled',   icon: '♻️' },
  { value: '8,200', label: 'kg CO₂ Saved', icon: '🌱' },
];

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep]       = useState<Step>('phone');
  const [phone, setPhone]     = useState('');
  const [otp, setOtp]         = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await authApi.sendOtp(phone);
      setStep('otp');
      startResendCooldown();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await authApi.verifyOtp(phone, otp);
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (resendCooldown > 0) return;
    await authApi.sendOtp(phone);
    startResendCooldown();
  }

  function startResendCooldown() {
    setResendCooldown(30);
    const t = setInterval(() => {
      setResendCooldown((c) => {
        if (c <= 1) { clearInterval(t); return 0; }
        return c - 1;
      });
    }, 1000);
  }

  /* OTP digit input handler */
  function handleOtpChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value.replace(/\D/g, '').slice(0, 6);
    setOtp(val);
  }

  return (
    <div className="min-h-screen flex">

      {/* ── Left brand panel (hidden on mobile) ─────────────── */}
      <div className="hidden lg:flex lg:w-[52%] xl:w-[55%] bg-hero-gradient flex-col justify-between p-12 relative overflow-hidden">
        {/* Blob decorations */}
        <div className="blob w-96 h-96 bg-primary-400 top-[-6rem] right-[-4rem]" />
        <div className="blob w-64 h-64 bg-primary-300 bottom-10 left-[-2rem]" />
        <div className="blob w-40 h-40 bg-accent-lime top-1/2 left-[60%] opacity-10" />

        {/* Floating leaves */}
        <LeafDecoration className="absolute top-24 right-[20%] w-14 h-14 text-white/10 animate-float" />
        <LeafDecoration className="absolute bottom-40 right-[10%] w-9 h-9 text-primary-300/20 animate-float-delayed" />
        <LeafDecoration className="absolute top-1/2 left-[5%] w-20 h-20 text-white/5 animate-float-slow" />

        {/* Dot grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

        {/* Logo */}
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
              <LeafDecoration className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-white font-extrabold text-xl block leading-tight">Harit Sahar</span>
              <span className="text-primary-200 text-xs font-ne">हरित शहर</span>
            </div>
          </Link>
        </div>

        {/* Center tagline */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-12">
          <h1 className="text-5xl xl:text-6xl font-extrabold text-white leading-tight text-balance mb-3">
            <span className="block font-ne text-4xl xl:text-5xl text-primary-200 mb-2">कचरा → खजाना</span>
            Join Nepal&apos;s Green Revolution
          </h1>
          <p className="text-primary-200 text-lg mt-5 leading-relaxed max-w-md">
            Every kilogram recycled earns you rewards, reduces CO₂, and helps build a cleaner Kathmandu for everyone.
          </p>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-4">
            {impactStats.map((s) => (
              <div key={s.label} className="glass rounded-2xl p-4 text-center">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-white font-extrabold text-lg leading-tight">{s.value}</div>
                <div className="text-primary-300 text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div className="relative z-10">
          <div className="glass rounded-2xl p-5 max-w-sm">
            <p className="text-white/90 text-sm leading-relaxed italic">
              &ldquo;Since joining Harit Sahar, I&apos;ve earned ₹800 in rewards and reduced my household waste by 40%.&rdquo;
            </p>
            <div className="flex items-center gap-3 mt-3">
              <div className="avatar w-8 h-8 text-xs">P</div>
              <div>
                <p className="text-white font-semibold text-xs">Priya Sharma</p>
                <p className="text-primary-300 text-[10px]">Household member, Lalitpur</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right auth panel ─────────────────────────────────── */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-surface min-h-screen">
        {/* Mobile logo */}
        <div className="lg:hidden mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-primary-gradient flex items-center justify-center shadow-glow-sm">
              <LeafDecoration className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <span className="text-primary-700 font-extrabold text-xl block leading-tight">Harit Sahar</span>
              <span className="text-primary-400 text-[10px] font-ne">हरित शहर</span>
            </div>
          </Link>
        </div>

        <div className="w-full max-w-sm">
          {/* Step indicator */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className={`h-2 rounded-full transition-all duration-500 ${step === 'phone' ? 'w-8 bg-primary-500' : 'w-3 bg-primary-200'}`} />
            <div className={`h-2 rounded-full transition-all duration-500 ${step === 'otp' ? 'w-8 bg-primary-500' : 'w-3 bg-primary-200'}`} />
          </div>

          {step === 'phone' ? (
            <div className="animate-fade-up">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Welcome back! 👋</h2>
              <p className="text-gray-500 text-sm mb-8">
                Enter your Nepal mobile number to continue.
              </p>

              <form onSubmit={handleSendOtp} className="space-y-5">
                <div>
                  <label className="label">Mobile Number</label>
                  <div className="flex">
                    <span className="phone-prefix">
                      <span>🇳🇵</span>
                      <span>+977</span>
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98XXXXXXXX"
                      className="phone-input"
                      required
                      autoFocus
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5">Format: 9XXXXXXXXX (10 digits)</p>
                </div>

                {error && (
                  <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                    <span className="flex-shrink-0 mt-0.5">⚠️</span>
                    <span>{error}</span>
                  </div>
                )}

                <button type="submit" disabled={loading} className="btn-primary w-full btn-lg">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Sending OTP...
                    </span>
                  ) : (
                    'Send OTP →'
                  )}
                </button>
              </form>
            </div>
          ) : (
            <div className="animate-fade-up">
              <button
                onClick={() => { setStep('phone'); setOtp(''); setError(''); }}
                className="flex items-center gap-1.5 text-sm text-primary-500 hover:text-primary-700 mb-6 transition-colors font-medium"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Change number
              </button>

              <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Check your phone</h2>
              <p className="text-gray-500 text-sm mb-8">
                We sent a 6-digit code to{' '}
                <span className="font-semibold text-gray-800">+977 {phone}</span>
              </p>

              <form onSubmit={handleVerifyOtp} className="space-y-5">
                {/* OTP single input styled as boxes */}
                <div>
                  <label className="label">Verification Code</label>
                  <div className="relative">
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      value={otp}
                      onChange={handleOtpChange}
                      placeholder="••••••"
                      className="w-full border-2 border-gray-200 rounded-2xl px-5 py-4 text-center text-3xl font-bold tracking-[0.6em] text-primary-700
                                 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 bg-white
                                 transition-all duration-200 caret-transparent placeholder-gray-200"
                      autoFocus
                      required
                    />
                    {/* Progress dots */}
                    <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
                      {[0,1,2,3,4,5].map((i) => (
                        <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                          i < otp.length ? 'bg-primary-500 scale-125' : 'bg-gray-200'
                        }`} />
                      ))}
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                    <span className="flex-shrink-0 mt-0.5">⚠️</span>
                    <span>{error}</span>
                  </div>
                )}

                <button type="submit" disabled={loading || otp.length < 6} className="btn-primary w-full btn-lg disabled:opacity-50">
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Verifying...
                    </span>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Verify &amp; Sign In
                    </>
                  )}
                </button>

                <p className="text-center text-sm text-gray-400">
                  Didn&apos;t receive it?{' '}
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={resendCooldown > 0}
                    className="text-primary-500 hover:text-primary-700 font-semibold disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
                  >
                    {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend OTP'}
                  </button>
                </p>
              </form>
            </div>
          )}

          <p className="text-center text-xs text-gray-400 mt-10 leading-relaxed">
            By signing in, you agree to our{' '}
            <a href="#" className="text-primary-500 hover:underline">Terms of Service</a>{' '}
            and{' '}
            <a href="#" className="text-primary-500 hover:underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
