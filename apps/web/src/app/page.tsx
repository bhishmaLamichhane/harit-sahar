import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Harit Sahar — Smart Waste Management Nepal',
  description: "Nepal's smartest waste management platform connecting households, collectors, and recyclers for a cleaner Kathmandu.",
};

/* ── Data ─────────────────────────────────────────────────── */
const stats = [
  { value: '2,400+', label: 'Tonnes Recycled',      labelNe: 'टन पुनर्प्रयोग',      color: 'text-primary-600' },
  { value: '156',    label: 'Active Collectors',     labelNe: 'सक्रिय कलेक्टरहरू',    color: 'text-primary-600' },
  { value: '1,200+', label: 'Households Served',     labelNe: 'सेवा गरिएका घरधुरी',   color: 'text-primary-600' },
  { value: '8,200',  label: 'kg CO₂ Saved',          labelNe: 'CO₂ बचत (किलोग्राम)',  color: 'text-primary-600' },
];

const roles = [
  {
    emoji: '🏘️',
    title: 'Households',
    titleNe: 'घरधुरीहरू',
    color: 'from-green-50 to-emerald-50',
    border: 'border-green-100',
    accent: 'text-green-700',
    points: ['Schedule pickups on-demand', 'Earn green reward points', 'Track your CO₂ impact', 'Shop recycled products'],
  },
  {
    emoji: '🚲',
    title: 'Collectors',
    titleNe: 'कलेक्टरहरू',
    color: 'from-blue-50 to-sky-50',
    border: 'border-blue-100',
    accent: 'text-blue-700',
    points: ['Receive nearby job alerts', 'Real-time GPS navigation', 'Track daily earnings', 'Build your reputation'],
  },
  {
    emoji: '♻️',
    title: 'Recyclers',
    titleNe: 'रिसाइक्लरहरू',
    color: 'from-purple-50 to-violet-50',
    border: 'border-purple-100',
    accent: 'text-purple-700',
    points: ['Manage waste inventory', 'List recycled products', 'Accept secure payments', 'Grow your business'],
  },
];

const howItWorks = [
  {
    step: '01',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 8.25h3m-3 3h3m-3 3h3" />
      </svg>
    ),
    title: 'Request a Pickup',
    titleNe: 'पिकअप अनुरोध गर्नुस्',
    desc: 'Select your waste type, choose a time, and confirm your address. A verified collector is matched to you within minutes.',
  },
  {
    step: '02',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    title: 'Live Tracking',
    titleNe: 'लाइभ ट्र्याकिङ',
    desc: 'Watch your collector en-route on a live map. Get push notifications at every stage from assigned to completed.',
  },
  {
    step: '03',
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    title: 'Earn Green Points',
    titleNe: 'हरित पोइन्ट कमाउनुस्',
    desc: 'Points are automatically calculated based on the weight and type of waste recycled. Redeem for cash or free pickups.',
  },
];

const wasteCategories = [
  { label: 'Organic',    labelNe: 'जैविक',     color: 'bg-green-100 text-green-800',   icon: '🌿' },
  { label: 'Plastic',    labelNe: 'प्लास्टिक',  color: 'bg-blue-100 text-blue-800',     icon: '♻️' },
  { label: 'Paper',      labelNe: 'कागज',      color: 'bg-yellow-100 text-yellow-800', icon: '📄' },
  { label: 'Metal',      labelNe: 'धातु',       color: 'bg-gray-100 text-gray-700',     icon: '🔩' },
  { label: 'E-Waste',    labelNe: 'इ-फोहोर',   color: 'bg-purple-100 text-purple-800', icon: '💻' },
  { label: 'Glass',      labelNe: 'काँच',       color: 'bg-cyan-100 text-cyan-800',     icon: '🫙' },
  { label: 'Hazardous',  labelNe: 'खतरनाक',    color: 'bg-red-100 text-red-800',       icon: '⚠️' },
  { label: 'Mixed',      labelNe: 'मिश्रित',    color: 'bg-orange-100 text-orange-800', icon: '🗑️' },
];

const footerLinks = {
  Platform: [
    { label: 'Request Pickup', href: '/login' },
    { label: 'Rewards Program', href: '/login' },
    { label: 'Marketplace', href: '/login' },
    { label: 'Waste Guide', href: '/login' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Impact Report', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

/* ── SVG Decorations ──────────────────────────────────────── */
function LeafDecoration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="currentColor">
      <path d="M40 4C20 4 8 22 8 40c0 8 3 20 12 28 4-12 12-22 20-28-8 8-14 18-16 30 4 2 8 2 12 2 20 0 36-16 36-36S60 4 40 4z" opacity="0.9"/>
    </svg>
  );
}

function WaveDivider() {
  return (
    <svg viewBox="0 0 1440 80" className="w-full -mb-1" preserveAspectRatio="none" fill="white">
      <path d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1350,20 1440,40 L1440,80 L0,80 Z"/>
    </svg>
  );
}

/* ── Page ─────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden">

      {/* ── Navbar ──────────────────────────────────────────── */}
      <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-primary-gradient flex items-center justify-center shadow-glow-sm group-hover:shadow-glow transition-shadow duration-300">
              <LeafDecoration className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-lg text-primary-700 leading-tight block">Harit Sahar</span>
              <span className="text-[9px] text-primary-400 font-ne leading-none block tracking-wide">हरित शहर</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm text-gray-600 hover:text-primary-600 font-medium transition-colors">How It Works</a>
            <a href="#roles"        className="text-sm text-gray-600 hover:text-primary-600 font-medium transition-colors">For Everyone</a>
            <a href="#impact"       className="text-sm text-gray-600 hover:text-primary-600 font-medium transition-colors">Our Impact</a>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden sm:block text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors">
              Log In
            </Link>
            <Link href="/login" className="btn-primary text-sm">
              Get Started →
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────── */}
      <section className="relative bg-hero-gradient overflow-hidden">
        {/* Ambient blobs */}
        <div className="blob w-96 h-96 bg-primary-400 top-[-8rem] right-[-6rem]" />
        <div className="blob w-72 h-72 bg-primary-300 bottom-[-4rem] left-[10%]" />
        <div className="blob w-48 h-48 bg-accent-lime top-1/3 left-[5%] opacity-10" />

        {/* Floating leaf decorations */}
        <LeafDecoration className="absolute top-16 right-[12%] w-16 h-16 text-white/10 animate-float" />
        <LeafDecoration className="absolute bottom-20 right-[25%] w-10 h-10 text-primary-300/20 animate-float-delayed" />
        <LeafDecoration className="absolute top-1/2 left-[3%] w-20 h-20 text-white/5 animate-float-slow" />

        {/* Dot pattern */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl mx-auto text-center">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 glass px-4 py-2 text-sm text-white/90 mb-8 animate-fade-down">
              <span>🇳🇵</span>
              <span className="font-medium">Built for Kathmandu &amp; Nepal</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-green" />
            </div>

            {/* Bilingual headline */}
            <h1 className="animate-fade-up text-balance">
              <span className="block text-5xl sm:text-7xl font-extrabold text-white leading-none mb-2 font-ne">
                कचरा → खजाना
              </span>
              <span className="block text-3xl sm:text-4xl font-light text-primary-200 tracking-wide mt-3">
                Waste → Treasure
              </span>
            </h1>

            <p className="mt-8 text-lg sm:text-xl text-primary-100 max-w-2xl mx-auto leading-relaxed animate-fade-up stagger-2">
              Nepal&apos;s smartest waste management platform — connecting households, collectors,
              and recyclers for a cleaner, greener Kathmandu.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up stagger-3">
              <Link href="/login" className="btn-white btn-lg shadow-glow group">
                <span>Request a Pickup</span>
                <svg viewBox="0 0 24 24" className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <a href="#how-it-works" className="btn-outline-white">
                How It Works ↓
              </a>
            </div>

            {/* Mini social proof */}
            <div className="mt-12 flex items-center justify-center gap-6 animate-fade-up stagger-4">
              <div className="flex -space-x-2">
                {['A','B','C','D','E'].map((l, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-primary-600 avatar text-[10px]" style={{ zIndex: 5 - i }}>
                    {l}
                  </div>
                ))}
              </div>
              <p className="text-sm text-primary-200">
                <span className="text-white font-bold">1,200+</span> households already recycling
              </p>
            </div>
          </div>
        </div>

        {/* Wave transition */}
        <WaveDivider />
      </section>

      {/* ── Stats bar ───────────────────────────────────────── */}
      <section id="impact" className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <div key={s.label} className={`animate-fade-up stagger-${i + 1}`}>
                <div className="stat-number">{s.value}</div>
                <div className="text-sm font-semibold text-gray-700 mt-1">{s.label}</div>
                <div className="text-xs text-gray-400 font-ne mt-0.5">{s.labelNe}</div>
              </div>
            ))}
          </div>

          {/* Progress bands */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: 'Organic Waste Diverted', pct: '72%', w: 'w-[72%]' },
              { label: 'Collector Acceptance Rate', pct: '94%', w: 'w-[94%]' },
              { label: 'On-Time Pickup Rate', pct: '88%', w: 'w-[88%]' },
            ].map((p) => (
              <div key={p.label} className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium text-gray-600">
                  <span>{p.label}</span><span className="text-primary-600">{p.pct}</span>
                </div>
                <div className="progress-track">
                  <div className={`progress-fill ${p.w}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ────────────────────────────────────── */}
      <section id="how-it-works" className="bg-primary-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label">
              <span className="w-8 h-px bg-primary-400 block" />
              Simple Process
              <span className="w-8 h-px bg-primary-400 block" />
            </span>
            <h2 className="section-title">How It Works</h2>
            <p className="text-gray-400 mt-2 font-ne text-base">यो कसरी काम गर्छ</p>
            <p className="section-subtitle mx-auto">
              From request to reward in three easy steps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-primary-gradient z-0" />

            {howItWorks.map((step, i) => (
              <div key={step.step} className={`card-hover p-8 text-center relative z-10 animate-fade-up stagger-${i + 1}`}>
                <div className="w-14 h-14 rounded-2xl bg-primary-gradient shadow-glow-sm text-white flex items-center justify-center mx-auto mb-5">
                  {step.icon}
                </div>
                <span className="text-xs font-bold tracking-widest text-primary-300 uppercase mb-2 block">
                  Step {step.step}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-xs text-primary-500 font-ne mb-3">{step.titleNe}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Role Cards ──────────────────────────────────────── */}
      <section id="roles" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label">
              <span className="w-8 h-px bg-primary-400 block" />
              Built For Everyone
              <span className="w-8 h-px bg-primary-400 block" />
            </span>
            <h2 className="section-title">One Platform, Three Superpowers</h2>
            <p className="section-subtitle mx-auto">
              Whether you generate waste, collect it, or transform it — Harit Sahar works for you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {roles.map((r, i) => (
              <div key={r.title}
                className={`rounded-3xl bg-gradient-to-br ${r.color} border ${r.border} p-8 hover:shadow-card-md transition-shadow duration-300 animate-fade-up stagger-${i + 1}`}>
                <div className="text-5xl mb-5">{r.emoji}</div>
                <h3 className={`text-2xl font-extrabold ${r.accent} mb-1`}>{r.title}</h3>
                <p className="text-xs text-gray-400 font-ne mb-5">{r.titleNe}</p>
                <ul className="space-y-2.5">
                  {r.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-sm text-gray-700">
                      <svg viewBox="0 0 20 20" className={`w-4 h-4 flex-shrink-0 ${r.accent}`} fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                      </svg>
                      {pt}
                    </li>
                  ))}
                </ul>
                <Link href="/login"
                  className="mt-7 w-full inline-flex items-center justify-center gap-2 text-sm font-bold py-2.5 px-5 rounded-xl border-2 border-current transition-all duration-200 hover:bg-white/60">
                  <span className={r.accent}>Join as {r.title}</span>
                  <span className={r.accent}>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Waste Categories ────────────────────────────────── */}
      <section className="bg-primary-700 py-20 relative overflow-hidden">
        <div className="blob w-80 h-80 bg-primary-500 top-[-4rem] left-[-4rem]" />
        <div className="blob w-64 h-64 bg-primary-400 bottom-0 right-0" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-label text-primary-300">
            <span className="w-8 h-px bg-primary-400 block" />
            Waste We Accept
            <span className="w-8 h-px bg-primary-400 block" />
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            8 Waste Categories
          </h2>
          <p className="text-primary-200 mb-12 max-w-xl mx-auto">
            Harit Sahar handles virtually every type of household waste with specialist recyclers for each.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {wasteCategories.map((w) => (
              <div key={w.label} className="glass rounded-2xl p-5 hover:bg-white/20 transition-colors duration-200 cursor-default">
                <div className="text-4xl mb-2">{w.icon}</div>
                <div className="font-bold text-white text-sm">{w.label}</div>
                <div className="text-primary-200 text-xs font-ne mt-0.5">{w.labelNe}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Technology highlight ─────────────────────────────── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left text */}
            <div>
              <span className="section-label">
                <span className="w-8 h-px bg-primary-400 block" />
                Powered by AI
              </span>
              <h2 className="section-title text-balance">
                Smart Technology for a <span className="gradient-text">Smarter City</span>
              </h2>
              <p className="mt-5 text-gray-500 leading-relaxed">
                Our AI-powered platform uses MobileNet image recognition to classify waste, Haversine geospatial matching to find the nearest collector, and real-time Firebase push notifications to keep everyone in sync.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { icon: '🤖', label: 'AI Waste Classification',   sub: 'AWS Lambda + MobileNet' },
                  { icon: '📍', label: 'GPS Collector Matching',     sub: 'Haversine algorithm' },
                  { icon: '🔔', label: 'Real-time Notifications',    sub: 'Firebase Cloud Messaging' },
                  { icon: '💳', label: 'Nepal Payment Integration',  sub: 'eSewa & Khalti wallets' },
                ].map((t) => (
                  <div key={t.label} className="flex gap-3 p-4 rounded-2xl bg-primary-50 border border-primary-100">
                    <span className="text-2xl flex-shrink-0">{t.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{t.label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{t.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — visual mock */}
            <div className="relative flex justify-center">
              <div className="relative w-72">
                {/* Phone frame */}
                <div className="w-72 h-[580px] rounded-[40px] bg-primary-gradient shadow-glow-lg border-4 border-primary-700 p-3 overflow-hidden">
                  <div className="w-full h-full rounded-[32px] bg-primary-800 overflow-hidden">
                    {/* Status bar */}
                    <div className="flex justify-between px-5 pt-3 pb-2">
                      <span className="text-white/60 text-xs">9:41</span>
                      <div className="flex gap-1 items-center">
                        <span className="text-white/60 text-xs">●●●</span>
                      </div>
                    </div>
                    {/* App content mockup */}
                    <div className="px-4 space-y-3">
                      <div className="text-center py-3">
                        <div className="text-white font-bold text-sm">नमस्ते, Priya! 🌿</div>
                        <div className="text-primary-300 text-xs mt-0.5">Your recycling overview</div>
                      </div>
                      {/* KPI row */}
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { icon: '🌟', val: '1,240', lbl: 'Points' },
                          { icon: '♻️', val: '8',     lbl: 'Pickups' },
                          { icon: '🌱', val: '6.1kg', lbl: 'CO₂ Saved' },
                          { icon: '📦', val: '12kg',  lbl: 'Recycled' },
                        ].map((k) => (
                          <div key={k.lbl} className="bg-primary-700/60 rounded-2xl p-3 text-center border border-white/10">
                            <div className="text-lg">{k.icon}</div>
                            <div className="text-white font-bold text-sm">{k.val}</div>
                            <div className="text-primary-300 text-xs">{k.lbl}</div>
                          </div>
                        ))}
                      </div>
                      {/* Quick action */}
                      <div className="bg-primary-400/80 rounded-2xl p-4 flex items-center justify-between border border-primary-300/30">
                        <div>
                          <div className="text-white font-bold text-sm">Request Pickup</div>
                          <div className="text-primary-100 text-xs mt-0.5">पिकअप अनुरोध गर्नुस्</div>
                        </div>
                        <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
                          <span className="text-xl">📅</span>
                        </div>
                      </div>
                      {/* Recent pickup */}
                      <div className="space-y-1.5">
                        <div className="text-primary-300 text-xs font-semibold px-1">RECENT PICKUPS</div>
                        {[
                          { type: 'Plastic', status: 'Completed', icon: '♻️', color: 'bg-green-400' },
                          { type: 'Organic', status: 'En Route',  icon: '🌿', color: 'bg-blue-400' },
                        ].map((p) => (
                          <div key={p.type} className="bg-primary-700/60 rounded-xl p-3 flex items-center justify-between border border-white/5">
                            <div className="flex items-center gap-2">
                              <span className="text-base">{p.icon}</span>
                              <span className="text-white text-xs font-medium">{p.type}</span>
                            </div>
                            <span className={`${p.color} text-white text-[10px] font-bold px-2 py-0.5 rounded-full`}>
                              {p.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Floating badge */}
                <div className="absolute -right-8 top-20 glass-dark text-white text-xs px-4 py-3 rounded-2xl shadow-card-lg animate-float">
                  <div className="font-bold">🌟 +50 pts</div>
                  <div className="text-primary-200 text-[10px]">Plastic recycled!</div>
                </div>
                <div className="absolute -left-10 bottom-24 glass-dark text-white text-xs px-4 py-3 rounded-2xl shadow-card-lg animate-float-delayed">
                  <div className="font-bold">🚲 On the way</div>
                  <div className="text-primary-200 text-[10px]">ETA: 12 mins</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="bg-primary-50 py-24">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-600 text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
            🌱 Join the Movement
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-primary-800 tracking-tight mb-5 text-balance">
            Kathmandu deserves a <span className="gradient-text">cleaner future.</span>
          </h2>
          <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto">
            Sign up free today. Your first pickup is on us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login" className="btn-primary btn-xl shadow-glow">
              Start Recycling Today 🌱
            </Link>
            <a href="#how-it-works" className="btn-secondary btn-xl">
              Learn More
            </a>
          </div>
          <p className="mt-8 text-sm text-gray-400">
            No credit card required · Works across Kathmandu · Nepali &amp; English
          </p>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="bg-primary-700 text-primary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {/* Brand col */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-primary-400/30 border border-primary-400/30 flex items-center justify-center">
                  <LeafDecoration className="w-5 h-5 text-primary-200" />
                </div>
                <div>
                  <span className="font-extrabold text-white block">Harit Sahar</span>
                  <span className="text-[10px] text-primary-300 font-ne">हरित शहर</span>
                </div>
              </div>
              <p className="text-sm text-primary-300 leading-relaxed mb-4">
                Smart waste management for a cleaner, greener Nepal.
              </p>
              <div className="flex gap-3">
                {['Twitter', 'Facebook', 'Instagram'].map((s) => (
                  <a key={s} href="#"
                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-xs font-bold text-white">
                    {s[0]}
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([col, links]) => (
              <div key={col}>
                <h4 className="text-white font-semibold text-sm mb-4">{col}</h4>
                <ul className="space-y-2.5">
                  {links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-sm text-primary-300 hover:text-white transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom row */}
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-primary-400">
            <span>© 2026 Harit Sahar. Made with 💚 in Kathmandu, Nepal.</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse-green" />
              <span>All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
