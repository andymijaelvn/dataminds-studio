import { LOGO_FULL, LOGO_ICON } from '../data/logo.js';

// Logo oficial de Dataminds + la palabra "studio"
export default function Logo({ height = 30, color = 'currentColor', studio = true }) {
  const [, , w, h] = LOGO_FULL.vb.split(' ').map(Number);
  return (
    <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 10, color }}>
      <svg
        viewBox={LOGO_FULL.vb}
        style={{ height, width: (height * w) / h }}
        fill={color}
        role="img"
        aria-label="Dataminds"
      >
        <path fillRule="evenodd" d={LOGO_FULL.d} />
      </svg>
      {studio && (
        <span
          className="mono"
          style={{
            fontSize: Math.max(11, height * 0.36),
            lineHeight: 1,
            padding: '5px 8px',
            borderRadius: 6,
            background: 'var(--cy)',
            color: 'var(--ink)',
            marginBottom: height * 0.08,
          }}
        >
          studio
        </span>
      )}
    </span>
  );
}

export function LogoIcon({ size = 60, color = 'currentColor', className = '' }) {
  return (
    <svg viewBox={LOGO_ICON.vb} width={size} height={size} fill={color} className={className} aria-hidden="true">
      <path fillRule="evenodd" d={LOGO_ICON.d} />
    </svg>
  );
}
