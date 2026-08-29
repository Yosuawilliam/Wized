import React, { useState } from 'react';
import { X, ArrowRight, ArrowLeft, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import { StepIndicator } from './StepIndicator';
import { WizardSteps } from './WizardSteps';
import { inquiryService } from '../../services/inquiryService';
import { InquiryData } from '../../types/inquiry';

interface ProjectWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

const INITIAL_FORM: InquiryData = {
  serviceNeeded: 'Commercial Production',
  goal: 'Brand Awareness & Prestige',
  deliverables: ['TV Commercial Master (4K)'],
  timeline: 'Standard (2 - 4 Weeks)',
  budgetRange: 'Rp 50.000.000 - Rp 100.000.000',
  projectDetails: '',
  name: '',
  email: '',
  phone: '',
  company: '',
};

export const ProjectWizardModal: React.FC<ProjectWizardModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<InquiryData>(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (field: keyof InquiryData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 7) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone) {
      setError('Harap isi Nama, Email, dan Nomor Telefon.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const res = await inquiryService.createInquiry(formData);
      onSuccess(res.message || 'Permintaan proyek Anda telah tersimpan di MongoDB WIZED.');
      onClose();
      setCurrentStep(1);
      setFormData(INITIAL_FORM);
    } catch (err: any) {
      setError(err.message || 'Gagal mengirimkan inquiry. Pastikan koneksi server berjalan.');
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
          maxWidth: '920px',
          background: '#09090b',
          borderRadius: '6px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          overflow: 'hidden',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.95)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div
          style={{
            padding: '1.5rem 2rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#0d0d11',
          }}
        >
          <div>
            <span className="section-label" style={{ marginBottom: 0 }}>
              START YOUR PROJECT
            </span>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff', margin: 0 }}>
              TELL US ABOUT YOUR PROJECT
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#9ca3af',
              cursor: 'pointer',
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '2rem' }}>
          {/* Step Progress Tracker */}
          <StepIndicator currentStep={currentStep} onStepClick={(step) => setCurrentStep(step)} />

          {/* Form Step Body */}
          <div
            style={{
              minHeight: '280px',
              background: '#0c0c10',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '4px',
              padding: '2rem',
              marginBottom: '1.5rem',
            }}
          >
            <WizardSteps
              currentStep={currentStep}
              formData={formData}
              onChange={handleChange}
            />

            {error && (
              <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '1rem', fontWeight: 600 }}>
                {error}
              </p>
            )}
          </div>

          {/* Key Advantages Grid matching screenshot */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              paddingTop: '1.5rem',
            }}
          >
            {[
              { title: 'Easy & Guided', desc: 'Step-by-step simple process' },
              { title: 'Custom Plan', desc: 'Tailored to your needs' },
              { title: 'Expert Review', desc: 'Reviewed by our production team' },
              { title: 'Fast Response', desc: "We'll get back within 24 hours" },
            ].map((adv, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <CheckCircle2 size={16} color="var(--accent-gold)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <h5 style={{ fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>{adv.title}</h5>
                  <p style={{ fontSize: '0.68rem', color: '#9ca3af' }}>{adv.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Controls Footer */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className="btn-secondary"
              style={{ opacity: currentStep === 1 ? 0.3 : 1 }}
            >
              <ArrowLeft size={16} />
              PREVIOUS
            </button>

            <button onClick={handleNext} disabled={loading} className="btn-primary">
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={16} />
                  SUBMITTING TO MONGODB...
                </>
              ) : currentStep === 7 ? (
                <>
                  SUBMIT PROJECT BRIEF
                  <Sparkles size={16} />
                </>
              ) : (
                <>
                  NEXT STEP
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
