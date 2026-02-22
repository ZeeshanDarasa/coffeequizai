'use client';

import Image from 'next/image';
import { Personality } from '../data/quiz';

interface ResultCardProps {
  result: Personality;
  onReset: () => void;
}

export default function ResultCard({ result, onReset }: ResultCardProps) {
  return (
    <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg overflow-hidden">
      <div className="relative w-full h-64">
        <Image
          src={result.image}
          alt={result.coffee}
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="p-8 text-center">
        <p
          className="text-sm font-semibold uppercase tracking-widest mb-2"
          style={{ color: '#C4855A', fontFamily: 'DM Sans, sans-serif' }}
        >
          You are a
        </p>
        <h2
          className="text-3xl font-bold mb-2"
          style={{ fontFamily: 'Lora, serif', color: '#3D2B1F' }}
        >
          {result.name}
        </h2>
        <p
          className="text-lg italic mb-4"
          style={{ color: '#8B5E3C', fontFamily: 'Lora, serif' }}
        >
          "{result.tagline}"
        </p>

        <div
          className="rounded-2xl px-6 py-4 mb-6"
          style={{ backgroundColor: '#FFF4EC' }}
        >
          <p style={{ color: '#6B4226', fontFamily: 'DM Sans, sans-serif' }} className="text-sm mb-1">
            Your coffee recommendation
          </p>
          <p
            className="text-xl font-semibold"
            style={{ color: '#C4855A', fontFamily: 'Lora, serif' }}
          >
            {result.coffee}
          </p>
        </div>

        <button
          onClick={onReset}
          className="px-8 py-3 rounded-full font-semibold transition-all duration-200 hover:opacity-90 active:scale-95"
          style={{
            backgroundColor: '#C4855A',
            color: '#fff',
            fontFamily: 'DM Sans, sans-serif',
          }}
        >
          Take it again
        </button>
      </div>
    </div>
  );
}
