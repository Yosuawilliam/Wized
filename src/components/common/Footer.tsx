import React from 'react';
import { Phone, Instagram, Mail, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenWizard: () => void;
  onOpenEstimator: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWizard, onOpenEstimator }) => {
  return (
    <footer
      style={{
        background: '#060608',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '5rem 0 2rem 0',
      }}
    >
      <div className="container">
        {/* Main CTA Grid Banner before footer links */}
        <div
          style={{
            background: 'linear-gradient(135deg, #121217 0%, #0c0c10 100%)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '4px',
            padding: '3.5rem 3rem',
            marginBottom: '5rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Decorative subtle lighting blur */}
          <div
            style={{
              position: 'absolute',
              right: '-5%',
              top: '-20%',
              width: '300px',
              height: '300px',
              background: 'radial-gradient(circle, rgba(230,200,150,0.12) 0%, rgba(0,0,0,0) 70%)',
              pointerEvents: 'none',
            }}
          />

          <div>
            <span className="section-label">HAVE A PROJECT IN MIND?</span>
            <h2
              style={{
                fontSize: '2.5rem',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: '#ffffff',
                margin: '0.5rem 0',
              }}
            >
              LET'S BRING YOUR NEXT STORY TO LIFE.
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '540px' }}>
              We turn bold concepts into world-class visual experiences. Reach out to collaborate with our Jakarta production team.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button onClick={onOpenWizard} className="btn-primary">
              START A PROJECT
              <ArrowUpRight size={16} />
            </button>
            <button onClick={onOpenEstimator} className="btn-secondary">
              LET'S COLLAB
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '3rem',
            marginBottom: '4rem',
          }}
        >
          {/* Brand info */}
          <div>
            <span
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: '1.8rem',
                fontWeight: 900,
                letterSpacing: '0.12em',
                color: '#fff',
                display: 'block',
                marginBottom: '0.5rem',
              }}
            >
              WIZED
            </span>
            <p
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.15em',
                color: 'var(--text-muted)',
                marginBottom: '0.25rem',
              }}
            >
              CREATIVE & PRODUCTION HOUSE
            </p>
            <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>JAKARTA, INDONESIA</p>
          </div>

          {/* Navigation */}
          <div>
            <h4
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                color: '#9ca3af',
                marginBottom: '1.25rem',
              }}
            >
              NAVIGATION
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {['Work', 'Services', 'Process', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    style={{
                      color: '#d1d5db',
                      textDecoration: 'none',
                      fontSize: '0.85rem',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-gold)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#d1d5db')}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                color: '#9ca3af',
                marginBottom: '1.25rem',
              }}
            >
              SERVICES
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                'Commercial Production',
                'Content Production',
                'Event Production',
                'Corporate / Profile',
                'Film & Documentary',
                'KOL Collaboration',
                'Animation',
              ].map((service) => (
                <li key={service} style={{ fontSize: '0.85rem', color: '#9ca3af' }}>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                color: '#9ca3af',
                marginBottom: '1.25rem',
              }}
            >
              RESOURCES
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li>
                <button
                  onClick={onOpenWizard}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#d1d5db',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  Build Your Project
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenWizard}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#d1d5db',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  Book a Consultation
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenEstimator}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#d1d5db',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  Project Estimator
                </button>
              </li>
              <li>
                <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>Client Portal (Coming Soon)</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                color: '#9ca3af',
                marginBottom: '1.25rem',
              }}
            >
              GET IN TOUCH
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.85rem' }}>
              <a
                href="tel:+6282190312695"
                style={{
                  color: '#d1d5db',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                }}
              >
                <Phone size={16} color="var(--accent-gold)" />
                +62 82190312695
              </a>
              <a
                href="https://instagram.com/wizedco"
                target="_blank"
                rel="noreferrer"
                style={{
                  color: '#d1d5db',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                }}
              >
                <Instagram size={16} color="var(--accent-gold)" />
                @wizedco
              </a>
              <a
                href="mailto:producedbywized@gmail.com"
                style={{
                  color: '#d1d5db',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                }}
              >
                <Mail size={16} color="var(--accent-gold)" />
                producedbywized@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            paddingTop: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.8rem',
            color: '#6b7280',
          }}
        >
          <span>© 2026 WIZED. All rights reserved.</span>
          <span>Crafted for high-impact visual storytelling.</span>
        </div>
      </div>
    </footer>
  );
};
