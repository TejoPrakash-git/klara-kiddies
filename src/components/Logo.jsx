import klaraLogo from './klara.jpg';

export default function Logo({ size = 38 }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <img
        src={klaraLogo}
        alt="Klara Kiddies"
        width={size}
        height={size}
        style={{ width: size, height: size, objectFit: 'contain', borderRadius: 10 }}
      />
      <div>
        <div className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700, lineHeight: 1.05, color: '#1E293B' }}>
          <span style={{ color: 'var(--kk-red)' }}>K</span>
          <span style={{ color: 'var(--kk-orange)' }}>l</span>
          <span style={{ color: 'var(--kk-yellow)' }}>a</span>
          <span style={{ color: 'var(--kk-green)' }}>r</span>
          <span style={{ color: 'var(--kk-blue)' }}>a</span>{' '}
          <span style={{ color: 'var(--kk-purple)' }}>Kiddies</span>
        </div>
        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
          JOYFUL PRESCHOOL &amp; DAYCARE
        </div>
      </div>
    </div>
  );
}
