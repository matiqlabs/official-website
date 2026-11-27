/*
 * Matiq Labs mark: "Stack". One container being set down onto another, mid-move.
 * The lower box is the body colour (bone on dark, ink on light); the box in motion is
 * signal orange and carries the corner-casting chamfer.
 */
export const MARK_BASE = 'M0 21A3 3 0 0 1 3 18H24A3 3 0 0 1 27 21V29A3 3 0 0 1 24 32H3A3 3 0 0 1 0 29Z';
export const MARK_TOP = 'M8 3A3 3 0 0 1 11 0H27L32 5V11A3 3 0 0 1 29 14H11A3 3 0 0 1 8 11Z';

export function MatiqMark({ size = 26, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} aria-hidden="true">
      <path fill="currentColor" d={MARK_BASE} />
      <path fill="#ff5a1f" d={MARK_TOP} />
    </svg>
  );
}

export function MatiqLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`mx-brand ${className}`}>
      <MatiqMark className="mx-brand-mark" />
      <span className="mx-brand-word" aria-hidden="true">matiq<span>labs</span></span>
    </span>
  );
}
