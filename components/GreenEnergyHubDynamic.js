'use client';

import dynamic from 'next/dynamic';

const GreenEnergyClientHub = dynamic(() => import('./GreenEnergyClientHub'), {
  ssr: false,
  loading: () => (
    <div className="max-w-[1400px] mx-auto px-6 py-16 text-center text-xs font-mono uppercase tracking-[0.2em] text-[#141c18]/60 dark:text-white/60">
      Loading interactive technical suite...
    </div>
  )
});

export default function GreenEnergyHubDynamic() {
  return <GreenEnergyClientHub />;
}
