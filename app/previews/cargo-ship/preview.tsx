'use client';

import { useState } from 'react';
import CargoShipBackground from '@/components/CargoShipBackground';

export default function CargoShipPreview() {
  const [paused, setPaused] = useState(false);
  const [clean, setClean] = useState(false);
  return <div style={{ position: 'fixed', inset: 0, zIndex: 1000, background: '#163a44', color: '#f0f5ef' }}>
    <CargoShipBackground paused={paused} />
    {!clean && <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(110deg, rgba(5,27,36,.62), transparent 55%)' }} />}
    {!clean && <div style={{ position: 'absolute', left: '5vw', top: '7vh', maxWidth: 410, pointerEvents: 'none', textShadow: '0 2px 24px #092a35' }}>
      <p style={{ color: '#c2d6d7', fontSize: 12, letterSpacing: '.18em', marginBottom: 16 }}>MATIQ LABS / MOTION STUDY</p>
      <h1 style={{ fontSize: 'clamp(32px, 4.6vw, 64px)', lineHeight: 1.04, letterSpacing: '-.045em', color: '#f0f5ef' }}>Always<br />moving forward.</h1>
      <p style={{ color: '#c2d6d7', fontSize: 15, marginTop: 20, maxWidth: 260 }}>A continuous ocean scene, made for the web.</p>
    </div>}
    <div style={{ position: 'absolute', bottom: 24, left: '5vw', display: 'flex', gap: 10 }}>
      <button onClick={() => setPaused(!paused)} aria-pressed={paused} style={buttonStyle}>{paused ? 'Play motion' : 'Pause motion'}</button>
      <button onClick={() => setClean(!clean)} aria-pressed={clean} style={buttonStyle}>{clean ? 'Show text' : 'Hide text'}</button>
    </div>
  </div>;
}

const buttonStyle = { background: '#102d36dd', color: '#e2eeec', border: '1px solid #5a777e', padding: '10px 15px', borderRadius: 5, fontSize: 14 };
