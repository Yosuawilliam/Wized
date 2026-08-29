import React from 'react';

const BRANDS = [
  { name: 'PERTAMINA', logo: 'PERTAMINA' },
  { name: 'SOYJOY', logo: 'SOYJOY' },
  { name: 'traveloka', logo: 'traveloka' },
  { name: 'BYD', logo: 'BYD' },
  { name: 'KLY', logo: 'KLY' },
  { name: 'HAMMER FIGHT', logo: 'HAMMER FIGHT' },
  { name: 'Alfamart', logo: 'Alfamart' },
];

export const TrustLogos: React.FC = () => {
  return (
    <section
      style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '2.5rem 0',
        background: '#070709',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.65rem',
                letterSpacing: '0.25em',
                fontWeight: 700,
                color: '#6b7280',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              TRUSTED BY
            </span>
            <div style={{ width: '30px', height: '1px', background: '#374151' }}></div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-around',
              flex: 1,
              gap: '2.5rem',
            }}
          >
            {BRANDS.map((brand) => (
              <span
                key={brand.name}
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: brand.name === 'BYD' ? '1.5rem' : brand.name === 'traveloka' ? '1.1rem' : '1.15rem',
                  fontWeight: 800,
                  letterSpacing: brand.name === 'BYD' ? '0.2em' : '0.05em',
                  color: '#9ca3af',
                  opacity: 0.6,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '1';
                  e.currentTarget.style.color = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '0.6';
                  e.currentTarget.style.color = '#9ca3af';
                }}
              >
                {brand.logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
