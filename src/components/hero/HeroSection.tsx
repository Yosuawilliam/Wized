import React from 'react';
import { ArrowRight, Play, ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  onOpenWizard: () => void;
  onOpenShowreel: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenWizard, onOpenShowreel }) => {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: '8rem',
        paddingBottom: '3rem',
        background: `linear-gradient(to bottom, rgba(9,9,11,0.55) 0%, rgba(9,9,11,0.85) 70%, #09090b 100%), url('https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=2000&auto=format&fit=crop')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
        backgroundAttachment: 'fixed',
        overflow: 'hidden',
      }}
    >
      {/* Decorative ambient studio lighting overlay */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(230,200,150,0.1) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
        <div style={{ maxWidth: '850px', position: 'relative', zIndex: 2 }}>
          {/* Tagline */}
          <span className="section-label" style={{ color: 'var(--accent-gold)' }}>
            CREATIVE & PRODUCTION HOUSE
          </span>

          {/* Main Headline */}
          <h1
            style={{
              fontSize: 'clamp(2.75rem, 6.5vw, 5.5rem)',
              lineHeight: 1.02,
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '-0.03em',
              color: '#ffffff',
              marginBottom: '1.75rem',
            }}
          >
            WE TURN <br />
            IDEAS INTO <br />
            <span style={{ color: '#ffffff' }}>VISUAL EXPERIENCES.</span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: 'clamp(1rem, 1.3vw, 1.25rem)',
              color: '#cbd5e1',
              maxWidth: '600px',
              marginBottom: '2.5rem',
              fontWeight: 400,
              lineHeight: 1.5,
            }}
          >
            Creative ideas. Cinematic execution. Strategic production that connects brands with modern audiences.
          </p>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button onClick={onOpenWizard} className="btn-primary">
              START A PROJECT
              <ArrowRight size={16} />
            </button>

            <button
              onClick={onOpenShowreel}
              className="btn-secondary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}
            >
              VIEW OUR WORK
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Play size={12} fill="#fff" color="#fff" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Floating Right Side SHOWREEL Trigger Badge */}
      <div
        onClick={onOpenShowreel}
        style={{
          position: 'absolute',
          right: '2.5rem',
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
          cursor: 'pointer',
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            background: 'rgba(9, 9, 11, 0.6)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--accent-gold)';
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          <Play size={20} fill="#fff" color="#fff" />
        </div>
        <span
          style={{
            writingMode: 'vertical-rl',
            fontSize: '0.65rem',
            fontWeight: 800,
            letterSpacing: '0.25em',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
          }}
        >
          SHOWREEL
        </span>
      </div>

      {/* Bottom Row bar: Jakarta tag & Scroll indicator */}
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '1.5rem',
          }}
        >
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.15em',
              color: '#9ca3af',
              textTransform: 'uppercase',
            }}
          >
            JAKARTA, INDONESIA
          </span>

          <a
            href="#work"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#9ca3af',
              textDecoration: 'none',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            SCROLL TO EXPLORE
            <ChevronDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
