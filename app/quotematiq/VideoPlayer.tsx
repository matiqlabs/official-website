'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Loader, Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import s from './video-player.module.css';

const fmt = (t: number) => {
  if (!Number.isFinite(t)) return '--:--';
  const m = Math.floor(t / 60);
  return `${m}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
};

type Props = { src: string; poster: string; label: string; className?: string };

/**
 * Click-to-play product video with a custom control bar (native chrome is hidden).
 *
 * Performance: the playhead/progress/labels are painted straight to the DOM via refs,
 * so playback causes zero React re-renders. State is only used for discrete
 * play/pause/ended/mute/fullscreen changes.
 */
export function VideoPlayer({ src, poster, label, className }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const buffered = useRef<HTMLSpanElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const timeLabel = useRef<HTMLSpanElement>(null);
  const totalLabel = useRef<HTMLSpanElement>(null);
  const scrubbing = useRef(false);
  const raf = useRef(0);

  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [muted, setMuted] = useState(false);
  const [full, setFull] = useState(false);
  const [dur, setDur] = useState(0);
  // Low-frequency state (timeupdate fires ~4x/s) used only for slider ARIA values;
  // the visible playhead is painted imperatively so playback never re-renders.
  const [ariaTime, setAriaTime] = useState(0);

  /** Paint playhead + buffered range + time labels without touching React state. */
  const paint = useCallback(() => {
    const v = video.current;
    if (!v) return;
    const d = v.duration || 0;
    const f = d ? Math.min(1, v.currentTime / d) : 0;
    if (fill.current) fill.current.style.width = `${(f * 100).toFixed(2)}%`;
    if (thumb.current) thumb.current.style.left = `${(f * 100).toFixed(2)}%`;
    if (timeLabel.current) timeLabel.current.textContent = fmt(v.currentTime);
    if (buffered.current) {
      try {
        if (v.buffered.length) buffered.current.style.width = `${((v.buffered.end(v.buffered.length - 1) / (d || 1)) * 100).toFixed(2)}%`;
      } catch { /* no ranges yet */ }
    }
    if (totalLabel.current) totalLabel.current.textContent = fmt(d);
  }, []);

  // rAF loop only while actually playing; keeps the bar smooth (timeupdate is ~4 Hz).
  useEffect(() => {
    if (!playing) return;
    const tick = () => { paint(); raf.current = requestAnimationFrame(tick); };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [playing, paint]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const listeners: Array<[string, () => void]> = [
      ['loadedmetadata', () => { setDur(v.duration || 0); paint(); }],
      ['durationchange', () => { setDur(v.duration || 0); paint(); }],
      ['progress', paint],
      ['seeked', paint],
      ['timeupdate', () => { setAriaTime(v.currentTime); paint(); }],
      ['play', () => { setPlaying(true); setEnded(false); }],
      ['pause', () => { setPlaying(false); paint(); }],
      ['ended', () => { setPlaying(false); setEnded(true); }],
      ['waiting', () => setWaiting(true)],
      ['playing', () => setWaiting(false)],
      ['canplay', () => setWaiting(false)],
    ];
    for (const [ev, fn] of listeners) v.addEventListener(ev, fn);
    return () => { for (const [ev, fn] of listeners) v.removeEventListener(ev, fn); };
  }, [paint]);

  useEffect(() => {
    const on = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);

  const toggle = useCallback(() => {
    const v = video.current;
    if (!v) return;
    if (v.paused || v.ended) {
      // Make sure metadata is fetched before the very first play/seek.
      if (v.readyState === 0) v.load();
      void v.play().catch(() => { /* needs a user gesture; this is one */ });
    } else {
      v.pause();
    }
  }, []);

  /** Seek by fraction of the *live* duration — never a stale copy. */
  const seekTo = useCallback((frac: number) => {
    const v = video.current;
    if (!v) return;
    if (!v.duration) { v.load(); return; }
    v.currentTime = Math.max(0, Math.min(1, frac)) * v.duration;
    paint();
  }, [paint]);

  const fracFrom = (e: ReactPointerEvent) => {
    const r = track.current?.getBoundingClientRect();
    return r ? (e.clientX - r.left) / r.width : 0;
  };
  const onTrackDown = (e: ReactPointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubbing.current = true;
    seekTo(fracFrom(e));
  };
  const onTrackMove = (e: ReactPointerEvent) => { if (scrubbing.current) seekTo(fracFrom(e)); };
  const onTrackUp = () => { scrubbing.current = false; };

  const setMute = (m: boolean) => {
    setMuted(m);
    if (video.current) video.current.muted = m;
  };

  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void wrap.current?.requestFullscreen?.();
  };

  return (
    <div ref={wrap} className={`${s.player}${className ? ` ${className}` : ''}`} data-playing={playing ? '1' : '0'}>
      <video
        ref={video}
        className={s.video}
        src={src}
        poster={poster}
        preload="metadata"
        playsInline
        onClick={toggle}
        aria-label={label}
      />

      {waiting && playing && <span className={s.spinner} aria-hidden="true"><Loader size={30} /></span>}

      {!playing && (
        <button type="button" className={s.bigPlay} onClick={toggle} aria-label={ended ? 'Replay video' : `Play video: ${label}`}>
          {ended ? <RotateCcw size={26} aria-hidden="true" /> : <Play size={26} aria-hidden="true" className={s.playGlyph} />}
        </button>
      )}

      <div className={s.bar}>
        <div
          ref={track}
          className={s.track}
          role="slider"
          tabIndex={0}
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={Math.round(dur)}
          aria-valuenow={Math.round(ariaTime)}
          aria-valuetext={`${fmt(ariaTime)} of ${fmt(dur)}`}
          onPointerDown={onTrackDown}
          onPointerMove={onTrackMove}
          onPointerUp={onTrackUp}
          onPointerCancel={onTrackUp}
          onKeyDown={e => {
            const v = video.current;
            if (!v) return;
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
              e.preventDefault();
              seekTo((v.currentTime + (e.key === 'ArrowLeft' ? -5 : 5)) / (v.duration || 1));
            }
          }}
        >
          <span ref={buffered} className={s.buffered} />
          <span ref={fill} className={s.fill} />
          <span ref={thumb} className={s.thumb} />
        </div>

        <div className={s.controls}>
          <button type="button" className={s.icon} onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          <button type="button" className={s.icon} onClick={() => setMute(!muted)} aria-label={muted ? 'Unmute' : 'Mute'} aria-pressed={muted}>
            {muted ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
          </button>
          <span className={s.time}><span ref={timeLabel}>0:00</span> <em>/</em> <span ref={totalLabel}>--:--</span></span>
          <span className={s.spacer} />
          <span className={s.liveTag} aria-hidden="true">QuoteMatiq · Demo</span>
          <button type="button" className={s.icon} onClick={toggleFull} aria-label={full ? 'Exit full screen' : 'Full screen'}>
            {full ? <Minimize size={16} aria-hidden="true" /> : <Maximize size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}
