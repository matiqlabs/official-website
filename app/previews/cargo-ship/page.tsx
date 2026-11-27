import type { Metadata } from 'next';
import CargoShipPreview from './preview';

export const metadata: Metadata = {
  title: 'Cargo ship background preview',
  robots: { index: false, follow: false },
};

export default function Page() { return <CargoShipPreview />; }
