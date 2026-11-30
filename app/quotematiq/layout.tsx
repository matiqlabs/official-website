import type { ReactNode } from 'react';
import { mxFonts } from '@/lib/fonts';
import { QuoteMatiqShell } from './site-shell';
import '@/app/home.css';
import '@/components/home/HomeSections.css';

export default function QuoteMatiqLayout({ children }: { children: ReactNode }) {
  return <QuoteMatiqShell className={mxFonts}>{children}</QuoteMatiqShell>;
}
