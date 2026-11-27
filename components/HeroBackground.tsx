'use client';

import dynamic from 'next/dynamic';

const ColorBends = dynamic(() => import('@/components/ColorBends'), { ssr: false });

export function HeroBackground() {
  return (
    <div className="hero-background" aria-hidden="true">
      <ColorBends
        className="hero-color-bends"
        colors={['#5b3df5', '#8a5cff', '#20d6c7']}
        rotation={90}
        speed={0.2}
        scale={1}
        frequency={1}
        warpStrength={1}
        mouseInfluence={1}
        noise={0.15}
        parallax={0.5}
        iterations={1}
        intensity={1.5}
        bandWidth={6}
        transparent
      />
      <div className="hero-color-bends-contrast" />
      <div className="hero-copy-veil" />
    </div>
  );
}
