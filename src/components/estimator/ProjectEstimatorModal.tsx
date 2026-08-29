import React, { useState } from 'react';
import { X, Calculator, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { estimateService } from '../../services/estimateService';
import { EstimateResult } from '../../types/estimate';

interface ProjectEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenWizard: () => void;
}

export const ProjectEstimatorModal: React.FC<ProjectEstimatorModalProps> = ({
  isOpen,
  onClose,
  onOpenWizard,
}) => {
  const [projectType, setProjectType] = useState('COMMERCIAL');
  const [shootingDays, setShootingDays] = useState(2);
  const [locationsCount, setLocationsCount] = useState(2);
  const [vfxLevel, setVfxLevel] = useState('MEDIUM');
  const [postProductionTier, setPostProductionTier] = useState('CINEMATIC');
  const [clientEmail, setClientEmail] = useState('');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EstimateResult | null>(null);

  if (!isOpen) return null;

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await estimateService.calculate({
        projectType,
        shootingDays,
        locationsCount,
        vfxLevel,
        postProductionTier,
        clientEmail,
      });
      setResult({
        minCost: res.minCost,
        maxCost: res.maxCost,
        formattedMin: res.formattedMin,
        formattedMax: res.formattedMax,
      });
    } catch (error) {
      console.error('Calculation error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '780px',
          background: '#0a0a0d',
          borderRadius: '6px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          padding: '2.5rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.95)',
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
          <X size={22} />
        </button>

        <div style={{ marginBottom: '2rem' }}>
          <span className="section-label">PROJECT ESTIMATOR</span>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', textTransform: 'uppercase' }}>
            GET AN ESTIMATE FOR YOUR PROJECT
          </h2>
          <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginTop: '0.4rem' }}>
            Calculate a budget range based on your production requirements.
          </p>
        </div>

        <form onSubmit={handleCalculate}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '2rem' }}>
            <div>
              <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.4rem' }}>
                PRODUCTION TYPE
              </label>
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff',
                  padding: '0.75rem',
                  borderRadius: '4px',
                  outline: 'none',
                }}
              >
                <option value="COMMERCIAL">COMMERCIAL TVC / DIGITAL</option>
                <option value="CONTENT">SOCIAL MEDIA CONTENT</option>
                <option value="EVENT">EVENT & CONCERT COVERAGE</option>
                <option value="CORPORATE">CORPORATE PROFILE</option>
                <option value="FILM">DOCUMENTARY / FILM</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.4rem' }}>
                SHOOTING DAYS ({shootingDays} DAY{shootingDays > 1 ? 'S' : ''})
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={shootingDays}
                onChange={(e) => setShootingDays(Number(e.target.value))}
                style={{ width: '100%', marginTop: '0.75rem', accentColor: 'var(--accent-gold)' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.4rem' }}>
                LOCATIONS COUNT ({locationsCount} LOCATION{locationsCount > 1 ? 'S' : ''})
              </label>
              <input
                type="range"
                min="1"
                max="8"
                value={locationsCount}
                onChange={(e) => setLocationsCount(Number(e.target.value))}
                style={{ width: '100%', marginTop: '0.75rem', accentColor: 'var(--accent-gold)' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.4rem' }}>
                VFX & MOTION GRAPHICS
              </label>
              <select
                value={vfxLevel}
                onChange={(e) => setVfxLevel(e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff',
                  padding: '0.75rem',
                  borderRadius: '4px',
                  outline: 'none',
                }}
              >
                <option value="BASIC">BASIC TYPOGRAPHY & CLEANUP</option>
                <option value="MEDIUM">MODERATE 2D/3D ANIMATION</option>
                <option value="HIGH">HEAVY CGI & COMPLEX VFX</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.4rem' }}>
                POST-PRODUCTION GRADING
              </label>
              <select
                value={postProductionTier}
                onChange={(e) => setPostProductionTier(e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff',
                  padding: '0.75rem',
                  borderRadius: '4px',
                  outline: 'none',
                }}
              >
                <option value="STANDARD">STANDARD COLOR CORRECTION</option>
                <option value="PREMIUM">PREMIUM REC709 BRAND LOOK</option>
                <option value="CINEMATIC">CINEMATIC DAVINCI RESOLVE GRADE</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.4rem' }}>
                EMAIL (OPTIONAL FOR QUOTE)
              </label>
              <input
                type="email"
                placeholder="client@company.com"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff',
                  padding: '0.75rem',
                  borderRadius: '4px',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? <Loader2 className="animate-spin" size={16} /> : <Calculator size={16} />}
              CALCULATE ESTIMATE NOW
            </button>
          </div>
        </form>

        {/* Estimation Display Card */}
        {result && (
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(230, 200, 150, 0.1) 0%, rgba(18, 18, 22, 0.9) 100%)',
              border: '1px solid var(--accent-gold)',
              borderRadius: '4px',
              padding: '1.75rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div>
              <span style={{ fontSize: '0.7rem', color: 'var(--accent-gold)', fontWeight: 700, letterSpacing: '0.15em' }}>
                ESTIMATED PRODUCTION RANGE
              </span>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fff', margin: '0.2rem 0' }}>
                {result.formattedMin} — {result.formattedMax}
              </h3>
              <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>
                Saved to MongoDB. Final quote will be confirmed upon brief review.
              </p>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenWizard();
              }}
              className="btn-primary"
            >
              BOOK WITH THIS ESTIMATE
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
