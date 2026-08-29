import React from 'react';
import { X, CheckCircle, ArrowRight } from 'lucide-react';
import { Service } from '../../types/service';

interface ServiceDetailModalProps {
  service: Service | null;
  onClose: () => void;
  onStartProject: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onStartProject,
}) => {
  if (!service) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '650px',
          background: '#0d0d11',
          borderRadius: '4px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          padding: '2.5rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.9)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'none',
            border: 'none',
            color: '#9ca3af',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </button>

        <span className="badge-gold" style={{ marginBottom: '1rem', display: 'inline-block' }}>
          PRODUCTION SERVICE
        </span>

        <h3
          style={{
            fontSize: '1.8rem',
            fontWeight: 800,
            color: '#fff',
            textTransform: 'uppercase',
            marginBottom: '0.5rem',
          }}
        >
          {service.title}
        </h3>

        <p style={{ color: 'var(--accent-gold)', fontSize: '0.9rem', marginBottom: '1.5rem', fontWeight: 600 }}>
          {service.subtitle}
        </p>

        <p style={{ color: '#d1d5db', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '2rem' }}>
          {service.description}
        </p>

        <div style={{ marginBottom: '2.5rem' }}>
          <h4 style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: '#9ca3af', marginBottom: '1rem' }}>
            KEY CAPABILITIES & DELIVERABLES
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            {service.features.map((feature, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff', fontSize: '0.85rem' }}>
                <CheckCircle size={15} color="var(--accent-gold)" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <button onClick={onClose} className="btn-secondary">
            CLOSE
          </button>
          <button
            onClick={() => {
              onClose();
              onStartProject();
            }}
            className="btn-primary"
          >
            BOOK THIS SERVICE
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
