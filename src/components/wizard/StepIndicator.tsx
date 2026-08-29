import React from 'react';
import { Check } from 'lucide-react';

const WIZARD_STEPS = [
  { num: 1, label: '01', title: 'WHAT DO YOU NEED?' },
  { num: 2, label: '02', title: 'WHAT ARE YOU TRYING TO ACHIEVE?' },
  { num: 3, label: '03', title: 'DELIVERABLES' },
  { num: 4, label: '04', title: 'TIMELINE' },
  { num: 5, label: '05', title: 'BUDGET' },
  { num: 6, label: '06', title: 'PROJECT DETAILS' },
  { num: 7, label: '07', title: 'UPLOAD BRIEF' },
];

interface StepIndicatorProps {
  currentStep: number;
  onStepClick: (step: number) => void;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, onStepClick }) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        marginBottom: '2.5rem',
        padding: '0 0.5rem',
        overflowX: 'auto',
      }}
    >
      {/* Background connector line */}
      <div
        style={{
          position: 'absolute',
          top: '18px',
          left: '2rem',
          right: '2rem',
          height: '1px',
          background: 'rgba(255, 255, 255, 0.15)',
          zIndex: 1,
        }}
      />

      {WIZARD_STEPS.map((step) => {
        const isCompleted = currentStep > step.num;
        const isCurrent = currentStep === step.num;

        return (
          <div
            key={step.num}
            onClick={() => {
              if (step.num < currentStep) onStepClick(step.num);
            }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
              zIndex: 2,
              cursor: step.num < currentStep ? 'pointer' : 'default',
              minWidth: '80px',
            }}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: isCurrent
                  ? 'var(--accent-gold)'
                  : isCompleted
                  ? '#10b981'
                  : '#121217',
                border: isCurrent
                  ? '2px solid #ffffff'
                  : isCompleted
                  ? '1px solid #10b981'
                  : '1px solid rgba(255, 255, 255, 0.2)',
                color: isCurrent ? '#000000' : isCompleted ? '#ffffff' : '#9ca3af',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '0.8rem',
                marginBottom: '0.5rem',
                transition: 'all 0.3s ease',
              }}
            >
              {isCompleted ? <Check size={16} /> : step.label}
            </div>

            <span
              style={{
                fontSize: '0.6rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: isCurrent ? '#ffffff' : '#6b7280',
                textAlign: 'center',
                textTransform: 'uppercase',
                maxWidth: '90px',
                lineHeight: 1.2,
              }}
            >
              {step.title}
            </span>
          </div>
        );
      })}
    </div>
  );
};
