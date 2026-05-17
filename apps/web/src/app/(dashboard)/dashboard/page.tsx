'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { authApi, pickupsApi, rewardsApi } from '@/lib/api';

/* ── Helpers ────────────────────────────────────────────────── */
const WASTE_ICONS: Record<string, string> = {
  ORGANIC: '🌿', PLASTIC: '♻️', PAPER: '📄',
  HAZARDOUS: '⚠️', METAL: '🔩', MIXED: '🗑️',
  GLASS: '🫙', ELECTRONIC: '💻',
};

const STATUS_MAP: Record<string, { label: string; cls: string; dot: string }> = {
  PENDING:              { label: 'Pending',    cls: 'status-pending',   dot: 'bg-amber-400' },
  ASSIGNED:             { label: 'Assigned',   cls: 'status-assigned',  dot: 'bg-blue-400' },
  COLLECTOR_EN_ROUTE:   { label: 'On the Way', cls: 'status-en-route',  dot: 'bg-indigo-400' },
  ARRIVED:              { label: 'Arrived',    cls: 'status-arrived',   dot: 'bg-violet-400' },
  COMPLETED:            { label: 'Completed',  cls: 'status-completed', dot: 'bg-green-400' },
  CANCELLED:            { label: 'Cancelled',  cls: 'status-cancelled', dot: 'bg-red-400' },
};

const QUICK_ACTIONS = [
  {
    href: '/pickup',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Request Pickup', labelNe: 'पिकअप अनुरोध',
    color: 'bg-primary-50 text-primary-600 border-primary-100',
    hoverColor: 'hover:bg-primary-100 hover:border-primary-200',
  },
  {
    href: '/rewards',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
      </svg>
    ),
    label: 'View Rewards', labelNe: 'पुरस्कारहरू',
    color: 'bg-amber-50 text-amber-600 border-amber-100',
    hoverColor: 'hover:bg-amber-100 hover:border-amber-200',
  },
  {
    href: '/guide',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    label: 'Waste Guide', labelNe: 'फोहोर गाइड',
    color: 'bg-purple-50 text-purple-600 border-purple-100',
    hoverColor: 'hover:bg-purple-100 hover:border-purple-200',
  },
  {
    href: '/marketplace',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" />
      </svg>
    ),
    label: 'Marketplace', labelNe: 'बजार',
    color: 'bg-blue-50 text-blue-600 border-blue-100',
    hoverColor: 'hover:bg-blue-100 hover:border-blue-200',
  },
];

/* ── KPI card sub-component ────────────────────────────────── */
function KpiCard({
  icon, label, value, sub, gradient, trend,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  sub: string;
  gradient: string;
  trend?: { val: string; up: boolean };
}) {
  return (
    <div className="kpi-card group">
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${gradient} shadow-sm text-white flex-shrink-0`}>
          {icon}
        </div>
        {trend && (
          <span className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-full ${
            trend.up ? 'text-green-700 bg-green-50' : 'text-red-600 bg-red-50'
          }`}>
            {trend.up ? '↑' : '↓'} {trend.val}
          </span>
        )}
      </div>
      <div className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">{value}</div>
      <div className="text-sm font-semibold text-gray-700 mt-1">{label}</div>
      <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
    </div>
  );
}

/* ── Page ──────────────────────────────────────────────────── */
export default function DashboardPage() {
  const { data: user }        = useQuery({ queryKey: ['me'],       queryFn: () => authApi.getMe().then(r => r.data) });
  const { data: pickupsData } = useQuery({ queryKey: ['pickups'],  queryFn: () => pickupsApi.list({ limit: 5 }).then(r => r.data) });
  const { data: rewards }     = useQuery({ queryKey: ['rewards'],  queryFn: () => rewardsApi.getBalance().then(r => r.data) });

  const pointsBalance = rewards?.balance?.toLocaleString() ?? '—';
  const pickupsCount  = pickupsData?.total ?? '—';

  const kpis = [
    {
      icon: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>,
      label: 'Points Balance', value: pointsBalance, sub: 'Reward points earned',
      gradient: 'bg-amber-gradient', trend: { val: '12%', up: true },
      style: 'from-amber-400 to-yellow-500',
    },
    {
      icon: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" /></svg>,
      label: 'Pickups This Month', value: pickupsCount, sub: 'Waste collection requests',
      gradient: '', trend: { val: '3', up: true },
      style: 'from-primary-400 to-primary-500',
    },
    {
      icon: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>,
      label: 'CO₂ Saved', value: '6.1 kg', sub: 'Estimated carbon offset',
      gradient: '', trend: { val: '0.8kg', up: true },
      style: 'from-green-400 to-emerald-500',
    },
    {
      icon: <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" /></svg>,
      label: 'Waste Recycled', value: '12.3 kg', sub: 'This month',
      gradient: '', trend: { val: '2.1kg', up: true },
      style: 'from-blue-400 to-sky-500',
    },
  ];

  const recentPickups = pickupsData?.data ?? [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">

      {/* ── Welcome banner ─────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-3xl bg-hero-gradient p-6 sm:p-8 text-white shadow-card-lg">
        {/* Blob */}
        <div className="blob w-64 h-64 bg-primary-400 -top-16 right-[-4rem] opacity-30" />
        <div className="blob w-40 h-40 bg-accent -bottom-10 right-[20%] opacity-20" />
        {/* Dot grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
              नमस्ते, {user?.name ?? 'Friend'}! 🌿
            </h1>
            <p className="text-primary-200 mt-1 text-sm">
              Here&apos;s your recycling overview for today
            </p>
            {/* Mini progress */}
            <div className="mt-4 max-w-xs space-y-1">
              <div className="flex justify-between text-xs text-primary-200">
                <span>Monthly recycling goal</span>
                <span className="font-bold text-white">12.3 / 20 kg</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-primary-300 to-white/80" />
              </div>
            </div>
          </div>
          <Link href="/pickup"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/20 text-white text-sm font-semibold px-5 py-3 rounded-2xl transition-all duration-200 backdrop-blur-sm">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Request Pickup
          </Link>
        </div>
      </div>

      {/* ── KPI grid ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k, i) => (
          <KpiCard
            key={k.label}
            icon={k.icon}
            label={k.label}
            value={k.value}
            sub={k.sub}
            gradient={`bg-gradient-to-br ${k.style}`}
            trend={k.trend}
          />
        ))}
      </div>

      {/* ── Quick Actions ───────────────────────────────────── */}
      <div>
        <h2 className="text-base font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {QUICK_ACTIONS.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className={`rounded-2xl border p-4 ${a.color} ${a.hoverColor} transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-md group`}
            >
              <div className="mb-3 group-hover:scale-110 transition-transform duration-200">
                {a.icon}
              </div>
              <div className="text-sm font-bold leading-tight">{a.label}</div>
              <div className="text-[10px] opacity-60 font-ne mt-0.5">{a.labelNe}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Main content grid ───────────────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* Pickups list — 2/3 width */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-gray-900">Recent Pickups</h2>
            <Link href="/pickups" className="text-sm text-primary-500 hover:text-primary-700 font-semibold transition-colors">
              View all →
            </Link>
          </div>

          <div className="card p-0 overflow-hidden">
            {recentPickups.length === 0 ? (
              /* Empty state */
              <div className="py-16 text-center px-6">
                <div className="w-16 h-16 rounded-3xl bg-primary-50 flex items-center justify-center mx-auto mb-4">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 text-primary-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                  </svg>
                </div>
                <h3 className="font-bold text-gray-800 mb-1">No pickups yet</h3>
                <p className="text-gray-400 text-sm mb-5 max-w-xs mx-auto">
                  Schedule your first waste pickup and start earning green reward points.
                </p>
                <Link href="/pickup" className="btn-primary text-sm">
                  Request Your First Pickup 🌱
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {recentPickups.map((p: any) => {
                  const status = STATUS_MAP[p.status] ?? { label: p.status, cls: '', dot: 'bg-gray-400' };
                  return (
                    <div key={p.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50/50 transition-colors cursor-pointer group">
                      {/* Waste icon */}
                      <div className="w-10 h-10 rounded-2xl bg-primary-50 flex items-center justify-center flex-shrink-0 text-xl group-hover:bg-primary-100 transition-colors">
                        {WASTE_ICONS[p.wasteCategories?.[0]] ?? '🗑️'}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">{p.address}</p>
                        <p className="text-xs text-gray-400 mt-0.5 truncate">
                          {p.wasteCategories?.join(', ')} · {new Date(p.createdAt).toLocaleDateString('en-NP', { day: 'numeric', month: 'short' })}
                        </p>
                      </div>

                      {/* Status */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`${status.cls} status-pill`}>
                          {status.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right panel — eco summary */}
        <div className="space-y-4">
          {/* Points card */}
          <div className="rounded-3xl p-5 text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #40916C 0%, #52B788 100%)' }}>
            <div className="blob w-32 h-32 bg-white/10 -top-6 -right-6" />
            <div className="relative">
              <p className="text-primary-100 text-xs font-semibold uppercase tracking-widest mb-1">Your Balance</p>
              <p className="text-4xl font-extrabold text-white">{pointsBalance}</p>
              <p className="text-primary-100 text-sm mt-0.5">Green reward points</p>
              <Link href="/rewards"
                className="mt-4 inline-flex items-center gap-1.5 bg-white/20 hover:bg-white/30 border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all duration-200">
                Redeem →
              </Link>
            </div>
          </div>

          {/* Eco impact */}
          <div className="card space-y-4">
            <h3 className="font-bold text-gray-900 text-sm">Your Eco Impact</h3>
            {[
              { label: 'Waste Recycled', value: '12.3 kg', icon: '♻️', pct: 62, color: 'from-primary-400 to-primary-500' },
              { label: 'CO₂ Saved',      value: '6.1 kg',  icon: '🌱', pct: 45, color: 'from-green-400 to-emerald-500' },
              { label: 'Trees Equivalent', value: '0.4',   icon: '🌳', pct: 30, color: 'from-lime-400 to-green-500' },
            ].map((s) => (
              <div key={s.label}>
                <div className="flex justify-between items-center mb-1.5">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-gray-600">
                    <span>{s.icon}</span>{s.label}
                  </span>
                  <span className="text-xs font-bold text-gray-800">{s.value}</span>
                </div>
                <div className="progress-track">
                  <div className={`progress-fill bg-gradient-to-r ${s.color}`} style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Tip of the day */}
          <div className="rounded-2xl bg-primary-50 border border-primary-100 p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">💡</span>
              <span className="text-xs font-bold text-primary-600 uppercase tracking-wide">Tip of the Day</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Rinse plastic bottles before recycling — contaminated plastics often end up in landfills instead.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
