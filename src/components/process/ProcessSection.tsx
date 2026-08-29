import React from 'react';
import { Compass, Lightbulb, ClipboardList, Camera, Film, CheckCircle2 } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'DISCOVERY',
    description: 'We understand your goals and define the creative direction.',
    icon: <Compass size={22} color="var(--accent-gold)" />,
  },
  {
    num: '02',
    title: 'CREATIVE DEVELOPMENT',
    description: 'Concept, treatment, script, moodboard, and planning.',
    icon: <Lightbulb size={22} color="var(--accent-gold)" />,
  },
  {
    num: '03',
    title: 'PRE-PRODUCTION',
    description: 'Crew, location, equipment, schedule, and logistics.',
    icon: <ClipboardList size={22} color="var(--accent-gold)" />,
  },
  {
    num: '04',
    title: 'PRODUCTION',
    description: 'We bring the concept to life with precision and passion.',
    icon: <Camera size={22} color="var(--accent-gold)" />,
  },
  {
    num: '05',
    title: 'POST-PRODUCTION',
    description: 'Editing, color grading, motion, sound design, and finishing.',
    icon: <Film size={22} color="var(--accent-gold)" />,
  },
  {
    num: '06',
    title: 'DELIVERY',
    description: 'Final master, formats, and assets delivered on time.',
    icon: <CheckCircle2 size={22} color="var(--accent-gold)" />,
  },
];

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="process"
      style={{
        padding: '7rem 0',
        background: '#09090b',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div style={{ marginBottom: '4.5rem' }}>
          <span className="section-label">OUR PROCESS</span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.25rem)',
              fontWeight: 800,
              textTransform: 'uppercase',
              color: '#ffffff',
              lineHeight: 1.1,
            }}
          >
            A STRUCTURED PROCESS. <br />
            CREATIVE AT HEART.
          </h2>
        </div>

        {/* Process Steps Line & Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '1.5rem',
            position: 'relative',
          }}
        >
          {STEPS.map((step, index) => (
            <div
              key={step.num}
              style={{
                background: 'rgba(18, 18, 22, 0.5)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '2rem 1.25rem',
                borderRadius: '4px',
                position: 'relative',
                transition: 'all 0.3s ease',
              }}
              className="process-step"
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.25rem',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'rgba(230, 200, 150, 0.1)',
                    border: '1px solid rgba(230, 200, 150, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {step.icon}
                </div>
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    color: 'var(--text-muted)',
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  {step.num}
                </span>
              </div>

              <h4
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: '#ffffff',
                  marginBottom: '0.5rem',
                  letterSpacing: '0.05em',
                  minHeight: '2.5rem',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {step.title}
              </h4>

              <p style={{ fontSize: '0.78rem', color: '#9ca3af', lineHeight: 1.5 }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .process-step:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(230, 200, 150, 0.4);
          transform: translateY(-3px);
        }
      `}</style>
    </section>
  );
};
