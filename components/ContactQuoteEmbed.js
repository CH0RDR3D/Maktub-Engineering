'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const QuoteBuilder = dynamic(() => import('./QuoteBuilder'), {
  ssr: false,
  loading: () => (
    <div className="p-8 border border-[#141c18]/15 dark:border-white/15 rounded-md text-center text-xs font-mono uppercase tracking-[0.18em]">
      Loading interactive quote builder...
    </div>
  )
});

export default function ContactQuoteEmbed() {
  const [initialService, setInitialService] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const svc = params.get('service');
    if (svc) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInitialService(svc);
    }
  }, []);

  return (
    <div className="p-5 sm:p-8 rounded-lg bg-[#ffffff] dark:bg-[#131d18] border border-[#141c18]/15 dark:border-white/15 shadow-sm">
      <QuoteBuilder key={initialService || 'inline'} initialServiceId={initialService} inline />
    </div>
  );
}
