'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { rewardsApi } from '@/lib/api';
import { useState } from 'react';

const REWARD_CATALOGUE = [
  { id: 'r1', icon: '💵', label: 'Cash Back',       labelNe: 'नगद फिर्ता', points: 500,  value: 'NPR 50' },
  { id: 'r2', icon: '⚡', label: 'Utility Credit',  labelNe: 'बिजुली क्रेडिट', points: 300, value: 'NPR 30' },
  { id: 'r3', icon: '📅', label: 'Free Pickup',     labelNe: 'नि:शुल्क पिकअप', points: 200, value: '1 Pickup' },
  { id: 'r4', icon: '🌳', label: 'Plant a Tree',    labelNe: 'रुख लगाउनुस्', points: 100,  value: '1 Sapling' },
];

const TIER_CONFIG = [
  { name: 'Seedling',  nameNe: 'बिरुवा',  min: 0,    max: 499,  color: '#6B7280', bg: 'bg-gray-100' },
  { name: 'Leaf',      nameNe: 'पात',      min: 500,  max: 1499, color: '#52B788', bg: 'bg-green-100' },
  { name: 'Tree',      nameNe: 'रुख',      min: 1500, max: 3999, color: '#2D6A4F', bg: 'bg-emerald-100' },
  { name: 'Forest',   nameNe: 'जंगल',    min: 4000, max: Infinity, color: '#1B4332', bg: 'bg-teal-100' },
];

function getTier(points: number) {
  return TIER_CONFIG.find((t) => points >= t.min && points <= t.max) ?? TIER_CONFIG[0];
}

export default function RewardsPage() {
  const qc = useQueryClient();
  const { data: balance, isLoading } = useQuery({
    queryKey: ['rewards'],
    queryFn: () => rewardsApi.getBalance().then((r: any) => r.data ?? r),
  });
  const [redeeming, setRedeeming] = useState<string | null>(null);

  const redeemMutation = useMutation({
    mutationFn: (rewardId: string) => rewardsApi.redeem(rewardId),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['rewards'] }); setRedeeming(null); },
  });

  const pts: number = balance?.balance ?? 0;
  const tier = getTier(pts);
  const nextTier = TIER_CONFIG[TIER_CONFIG.indexOf(tier) + 1];
  const progress = nextTier
    ? Math.min(100, ((pts - tier.min) / (nextTier.min - tier.min)) * 100)
    : 100;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Rewards</h1>
        <p className="text-gray-500 mt-1 text-sm font-ne">हरित पुरस्कार</p>
      </div>

      {/* Points card */}
      <div className="rounded-2xl bg-gradient-to-br from-[#2D6A4F] to-[#1B4332] p-6 text-white">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm text-[#B7E4C7]">Your Points Balance</p>
            <p className="text-4xl font-extrabold mt-1">
              {isLoading ? '—' : pts.toLocaleString()}
            </p>
            <p className="text-xs text-[#74C69D] mt-0.5">points</p>
          </div>
          <div className={`px-3 py-1.5 rounded-full text-xs font-bold ${tier.bg}`} style={{ color: tier.color }}>
            🌿 {tier.name}
          </div>
        </div>

        {nextTier && (
          <div>
            <div className="flex justify-between text-xs text-[#B7E4C7] mb-1.5">
              <span>{pts.toLocaleString()} pts</span>
              <span>{nextTier.min.toLocaleString()} pts for {nextTier.name}</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#52B788] rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
        {!nextTier && (
          <p className="text-[#74C69D] text-sm font-semibold">🏆 Maximum tier achieved!</p>
        )}
      </div>

      {/* How to earn */}
      <div className="card">
        <h2 className="font-semibold text-gray-800 mb-3">How to Earn Points</h2>
        <div className="space-y-2">
          {[
            { icon: '📅', action: 'Complete a pickup', pts: '+10 pts' },
            { icon: '🌿', action: 'Recycle 1 kg organic waste', pts: '+5 pts' },
            { icon: '♻️', action: 'Recycle 1 kg plastic', pts: '+8 pts' },
            { icon: '📄', action: 'Recycle 1 kg paper', pts: '+4 pts' },
          ].map((e) => (
            <div key={e.action} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-2">
                <span className="text-lg">{e.icon}</span>
                <span className="text-sm text-gray-700">{e.action}</span>
              </div>
              <span className="text-sm font-semibold text-[#2D6A4F]">{e.pts}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Redeem */}
      <div>
        <h2 className="font-semibold text-gray-800 mb-3">Redeem Rewards</h2>
        <div className="grid grid-cols-2 gap-3">
          {REWARD_CATALOGUE.map((r) => {
            const canRedeem = pts >= r.points;
            return (
              <div
                key={r.id}
                className={`card transition-all ${canRedeem ? 'hover:shadow-md hover:border-[#52B788]' : 'opacity-50'}`}
              >
                <div className="text-3xl mb-2">{r.icon}</div>
                <p className="font-semibold text-gray-800 text-sm">{r.label}</p>
                <p className="text-xs text-gray-400 font-ne mb-1">{r.labelNe}</p>
                <p className="text-xs text-[#2D6A4F] font-bold mb-3">{r.value}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                    🌟 {r.points} pts
                  </span>
                  <button
                    onClick={() => setRedeeming(r.id)}
                    disabled={!canRedeem || redeemMutation.isPending}
                    className="text-xs font-semibold text-[#2D6A4F] hover:text-[#1B4332] disabled:text-gray-300 transition-colors"
                  >
                    Redeem →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Confirm modal */}
      {redeeming && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            {(() => {
              const r = REWARD_CATALOGUE.find((x) => x.id === redeeming)!;
              return (
                <>
                  <div className="text-4xl text-center mb-3">{r.icon}</div>
                  <h3 className="text-lg font-bold text-center text-gray-900 mb-1">{r.label}</h3>
                  <p className="text-sm text-gray-500 text-center mb-6">
                    Redeem for <strong>{r.value}</strong> using <strong>{r.points} points</strong>?
                  </p>
                  {redeemMutation.isError && (
                    <p className="text-red-500 text-xs text-center mb-3">Redemption failed. Try again.</p>
                  )}
                  <div className="flex gap-3">
                    <button
                      onClick={() => setRedeeming(null)}
                      className="flex-1 btn-secondary text-sm py-2"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => redeemMutation.mutate(r.id)}
                      disabled={redeemMutation.isPending}
                      className="flex-1 btn-primary text-sm py-2"
                    >
                      {redeemMutation.isPending ? 'Processing...' : 'Confirm'}
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
