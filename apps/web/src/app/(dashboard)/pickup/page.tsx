'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { pickupsApi } from '@/lib/api';
import type { Metadata } from 'next';

const WASTE_CATEGORIES = [
  { id: 'ORGANIC',   icon: '🌿', label: 'Organic',   labelNe: 'जैविक' },
  { id: 'PLASTIC',   icon: '♻️', label: 'Plastic',   labelNe: 'प्लास्टिक' },
  { id: 'PAPER',     icon: '📄', label: 'Paper',     labelNe: 'कागज' },
  { id: 'METAL',     icon: '🔩', label: 'Metal',     labelNe: 'धातु' },
  { id: 'HAZARDOUS', icon: '⚠️', label: 'Hazardous', labelNe: 'खतरनाक' },
  { id: 'MIXED',     icon: '🗑️', label: 'Mixed',     labelNe: 'मिश्रित' },
];

const TIME_SLOTS = [
  { id: 'morning',   label: 'Morning',   time: '7:00 AM – 10:00 AM' },
  { id: 'afternoon', label: 'Afternoon', time: '11:00 AM – 2:00 PM' },
  { id: 'evening',   label: 'Evening',   time: '3:00 PM – 6:00 PM' },
];

export default function RequestPickupPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<string[]>([]);
  const [address, setAddress] = useState('');
  const [ward, setWard] = useState('');
  const [notes, setNotes] = useState('');
  const [slot, setSlot] = useState('');
  const [success, setSuccess] = useState(false);

  const mutation = useMutation({
    mutationFn: (data: any) => pickupsApi.create(data),
    onSuccess: () => setSuccess(true),
  });

  function toggleCategory(id: string) {
    setCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({ wasteCategories: categories, address, ward: ward || undefined, notes, timeSlot: slot });
  }

  if (success) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-2xl font-bold text-[#2D6A4F] mb-2">Pickup Requested!</h2>
        <p className="text-gray-500 mb-2">We&apos;ve received your request. A collector will be assigned shortly.</p>
        <p className="text-sm text-gray-400 font-ne mb-8">पिकअप अनुरोध प्राप्त भयो।</p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => { setSuccess(false); setCategories([]); setAddress(''); setWard(''); setNotes(''); setSlot(''); }}
            className="btn-secondary text-sm"
          >
            New Request
          </button>
          <button onClick={() => router.push('/dashboard')} className="btn-primary text-sm">
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Request a Pickup</h1>
        <p className="text-gray-500 mt-1 text-sm font-ne">पिकअप अनुरोध गर्नुस्</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Waste Categories */}
        <div className="card">
          <h2 className="font-semibold text-gray-800 mb-1">Waste Categories</h2>
          <p className="text-xs text-gray-400 mb-4">Select all that apply</p>
          <div className="grid grid-cols-3 gap-3">
            {WASTE_CATEGORIES.map((cat) => {
              const active = categories.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-center ${
                    active
                      ? 'border-[#2D6A4F] bg-[#F0F9F4]'
                      : 'border-gray-200 hover:border-[#74C69D]'
                  }`}
                >
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="text-xs font-semibold text-gray-700">{cat.label}</span>
                  <span className="text-[10px] text-gray-400 font-ne">{cat.labelNe}</span>
                </button>
              );
            })}
          </div>
          {categories.length === 0 && mutation.isError && (
            <p className="text-red-500 text-xs mt-2">Please select at least one category.</p>
          )}
        </div>

        {/* Address */}
        <div className="card space-y-4">
          <h2 className="font-semibold text-gray-800">Pickup Location</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Address <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g. Baneshwor, House No. 12"
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#52B788]"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ward Number</label>
            <input
              type="text"
              value={ward}
              onChange={(e) => setWard(e.target.value)}
              placeholder="e.g. 17"
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#52B788]"
            />
          </div>
        </div>

        {/* Time Slot */}
        <div className="card">
          <h2 className="font-semibold text-gray-800 mb-4">Preferred Time Slot</h2>
          <div className="grid grid-cols-3 gap-3">
            {TIME_SLOTS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlot(s.id)}
                className={`p-3 rounded-xl border-2 text-center transition-all ${
                  slot === s.id
                    ? 'border-[#2D6A4F] bg-[#F0F9F4]'
                    : 'border-gray-200 hover:border-[#74C69D]'
                }`}
              >
                <p className="text-xs font-semibold text-gray-700">{s.label}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{s.time}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="card">
          <h2 className="font-semibold text-gray-800 mb-3">Additional Notes</h2>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any special instructions for the collector..."
            rows={3}
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#52B788] resize-none"
          />
        </div>

        {mutation.isError && (
          <p className="text-red-500 text-sm text-center">
            Failed to submit request. Please try again.
          </p>
        )}

        <button
          type="submit"
          disabled={mutation.isPending || categories.length === 0 || !address}
          className="btn-primary w-full py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {mutation.isPending ? 'Submitting...' : 'Submit Pickup Request 📅'}
        </button>
      </form>
    </div>
  );
}
