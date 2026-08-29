import React, { useState, useEffect } from 'react';
import {
  Tv,
  Smartphone,
  Video,
  Clapperboard,
  Briefcase,
  UserCheck,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { Service } from '../../types/service';
import { serviceService } from '../../services/serviceService';
import { ServiceDetailModal } from './ServiceDetailModal';

interface ServicesSectionProps {
  onOpenWizard: () => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Tv: <Tv size={28} color="var(--accent-gold)" />,
  Smartphone: <Smartphone size={28} color="var(--accent-gold)" />,
  Video: <Video size={28} color="var(--accent-gold)" />,
  Clapperboard: <Clapperboard size={28} color="var(--accent-gold)" />,
  Briefcase: <Briefcase size={28} color="var(--accent-gold)" />,
  UserCheck: <UserCheck size={28} color="var(--accent-gold)" />,
  Sparkles: <Sparkles size={28} color="var(--accent-gold)" />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenWizard }) => {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    serviceService.getServices().then(setServices).catch(console.error);
  }, []);

  return (
    <section
      id="services"
      style={{
        padding: '7rem 0',
        background: '#070709',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div className="container">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: '4rem',
          }}
        >
          <div>
            <span className="section-label">WHAT WE DO</span>
            <h2
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.25rem)',
                fontWeight: 800,
                textTransform: 'uppercase',
                color: '#ffffff',
                lineHeight: 1.1,
              }}
            >
              END-TO-END PRODUCTION <br />
              SOLUTIONS
            </h2>
          </div>

          <p
            style={{
              color: 'var(--text-muted)',
              fontSize: '0.95rem',
              maxWidth: '420px',
              lineHeight: 1.6,
            }}
          >
            From creative development to final delivery, we provide full-service production tailored to your brand's needs.
          </p>
        </div>

        {/* Services Grid matching design screenshot */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {services.map((service) => (
            <div
              key={service._id}
              onClick={() => setSelectedService(service)}
              style={{
                background: 'rgba(18, 18, 22, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '2.25rem 1.75rem',
                borderRadius: '4px',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                minHeight: '260px',
              }}
              className="service-card"
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.75rem',
                }}
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '4px',
                    background: 'rgba(230, 200, 150, 0.08)',
                    border: '1px solid rgba(230, 200, 150, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {ICON_MAP[service.iconName] || <Tv size={28} color="var(--accent-gold)" />}
                </div>

                <ArrowUpRight size={20} color="#6b7280" className="card-arrow" />
              </div>

              <div>
                <h3
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    color: '#ffffff',
                    marginBottom: '0.5rem',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {service.title}
                </h3>
                <p style={{ color: '#9ca3af', fontSize: '0.78rem', lineHeight: 1.5 }}>
                  {service.subtitle}
                </p>
              </div>

              <style>{`
                .service-card:hover {
                  background: rgba(255, 255, 255, 0.04);
                  border-color: rgba(230, 200, 150, 0.4);
                  transform: translateY(-4px);
                }
                .service-card:hover .card-arrow {
                  color: var(--accent-gold) !important;
                  transform: translate(2px, -2px);
                }
              `}</style>
            </div>
          ))}
        </div>
      </div>

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onStartProject={onOpenWizard}
      />
    </section>
  );
};
