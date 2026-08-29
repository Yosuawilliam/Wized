import React from 'react';
import { InquiryData } from '../../types/inquiry';

interface WizardStepsProps {
  currentStep: number;
  formData: InquiryData;
  onChange: (field: keyof InquiryData, value: any) => void;
}

const SERVICES_OPTIONS = [
  'Commercial Production',
  'Content Production',
  'Event Production',
  'Film & Documentary',
  'Corporate / Profile',
  'KOL Collaboration',
  'Animation (2D / 3D)',
];

const GOAL_OPTIONS = [
  'Brand Awareness & Prestige',
  'Product Launch & Sales Drive',
  'Corporate Identity & Trust',
  'Event Coverage & Aftermovie',
  'Viral Social Media Campaign',
];

const DELIVERABLE_OPTIONS = [
  'TV Commercial Master (4K)',
  'Social Media Cuts (9:16 Reels)',
  'Behind The Scenes (BTS)',
  'High-Res Stills Photography',
  'Event Multicam Stream',
  '3D Product Renders',
];

const TIMELINE_OPTIONS = [
  'ASAP (Under 2 Weeks)',
  'Standard (2 - 4 Weeks)',
  'Flexible (1 - 2 Months)',
  'Long-Term Partnership',
];

const BUDGET_OPTIONS = [
  'Rp 25.000.000 - Rp 50.000.000',
  'Rp 50.000.000 - Rp 100.000.000',
  'Rp 100.000.000 - Rp 250.000.000',
  'Rp 250.000.000+',
];

export const WizardSteps: React.FC<WizardStepsProps> = ({ currentStep, formData, onChange }) => {
  const toggleDeliverable = (item: string) => {
    const list = formData.deliverables || [];
    if (list.includes(item)) {
      onChange('deliverables', list.filter((i) => i !== item));
    } else {
      onChange('deliverables', [...list, item]);
    }
  };

  switch (currentStep) {
    case 1:
      return (
        <div>
          <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '0.5rem', fontWeight: 800 }}>
            01. WHAT DO YOU NEED?
          </h3>
          <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            Select the primary service type required for your project.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {SERVICES_OPTIONS.map((srv) => {
              const selected = formData.serviceNeeded === srv;
              return (
                <div
                  key={srv}
                  onClick={() => onChange('serviceNeeded', srv)}
                  style={{
                    background: selected ? 'rgba(230, 200, 150, 0.12)' : 'rgba(255,255,255,0.03)',
                    border: selected ? '1px solid var(--accent-gold)' : '1px solid rgba(255,255,255,0.1)',
                    color: selected ? '#ffffff' : '#d1d5db',
                    padding: '1.25rem 1rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    transition: 'all 0.2s ease',
                  }}
                >
                  {srv}
                </div>
              );
            })}
          </div>
        </div>
      );

    case 2:
      return (
        <div>
          <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '0.5rem', fontWeight: 800 }}>
            02. WHAT ARE YOU TRYING TO ACHIEVE?
          </h3>
          <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            What is the core objective of this visual production?
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {GOAL_OPTIONS.map((goal) => {
              const selected = formData.goal === goal;
              return (
                <div
                  key={goal}
                  onClick={() => onChange('goal', goal)}
                  style={{
                    background: selected ? 'rgba(230, 200, 150, 0.12)' : 'rgba(255,255,255,0.03)',
                    border: selected ? '1px solid var(--accent-gold)' : '1px solid rgba(255,255,255,0.1)',
                    color: selected ? '#ffffff' : '#d1d5db',
                    padding: '1rem 1.25rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                  }}
                >
                  {goal}
                </div>
              );
            })}
          </div>
        </div>
      );

    case 3:
      return (
        <div>
          <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '0.5rem', fontWeight: 800 }}>
            03. REQUIRED DELIVERABLES
          </h3>
          <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            Select all formats and assets you expect to receive. (Multiple selection allowed)
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
            {DELIVERABLE_OPTIONS.map((del) => {
              const selected = (formData.deliverables || []).includes(del);
              return (
                <div
                  key={del}
                  onClick={() => toggleDeliverable(del)}
                  style={{
                    background: selected ? 'rgba(230, 200, 150, 0.12)' : 'rgba(255,255,255,0.03)',
                    border: selected ? '1px solid var(--accent-gold)' : '1px solid rgba(255,255,255,0.1)',
                    color: selected ? '#ffffff' : '#d1d5db',
                    padding: '1rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                  }}
                >
                  {selected ? '✓ ' : '+ '} {del}
                </div>
              );
            })}
          </div>
        </div>
      );

    case 4:
      return (
        <div>
          <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '0.5rem', fontWeight: 800 }}>
            04. PROJECT TIMELINE
          </h3>
          <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            When do you plan to shoot and deliver the final assets?
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
            {TIMELINE_OPTIONS.map((t) => {
              const selected = formData.timeline === t;
              return (
                <div
                  key={t}
                  onClick={() => onChange('timeline', t)}
                  style={{
                    background: selected ? 'rgba(230, 200, 150, 0.12)' : 'rgba(255,255,255,0.03)',
                    border: selected ? '1px solid var(--accent-gold)' : '1px solid rgba(255,255,255,0.1)',
                    color: selected ? '#ffffff' : '#d1d5db',
                    padding: '1.25rem 1rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    textAlign: 'center',
                  }}
                >
                  {t}
                </div>
              );
            })}
          </div>
        </div>
      );

    case 5:
      return (
        <div>
          <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '0.5rem', fontWeight: 800 }}>
            05. ESTIMATED BUDGET RANGE
          </h3>
          <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            This helps our production producers tailor the crew and equipment options.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
            {BUDGET_OPTIONS.map((b) => {
              const selected = formData.budgetRange === b;
              return (
                <div
                  key={b}
                  onClick={() => onChange('budgetRange', b)}
                  style={{
                    background: selected ? 'rgba(230, 200, 150, 0.12)' : 'rgba(255,255,255,0.03)',
                    border: selected ? '1px solid var(--accent-gold)' : '1px solid rgba(255,255,255,0.1)',
                    color: selected ? '#ffffff' : '#d1d5db',
                    padding: '1.25rem 1rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    textAlign: 'center',
                  }}
                >
                  {b}
                </div>
              );
            })}
          </div>
        </div>
      );

    case 6:
      return (
        <div>
          <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '0.5rem', fontWeight: 800 }}>
            06. PROJECT DETAILS & SCOPE
          </h3>
          <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            Provide any specific details, moodboard links, or references.
          </p>
          <textarea
            rows={5}
            value={formData.projectDetails}
            onChange={(e) => onChange('projectDetails', e.target.value)}
            placeholder="Tell us about your brand, target audience, shooting location preferences, or reference video links..."
            style={{
              width: '100%',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '4px',
              color: '#fff',
              padding: '1rem',
              fontSize: '0.85rem',
              fontFamily: 'inherit',
              outline: 'none',
            }}
          />
        </div>
      );

    case 7:
      return (
        <div>
          <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '0.5rem', fontWeight: 800 }}>
            07. CONTACT INFORMATION & SUBMISSION
          </h3>
          <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            Where should our production team send your customized plan & estimate?
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.4rem' }}>
                FULL NAME *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => onChange('name', e.target.value)}
                placeholder="e.g. Budi Santoso"
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '4px',
                  color: '#fff',
                  padding: '0.8rem 1rem',
                  fontSize: '0.85rem',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.4rem' }}>
                EMAIL ADDRESS *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => onChange('email', e.target.value)}
                placeholder="e.g. budi@brand.com"
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '4px',
                  color: '#fff',
                  padding: '0.8rem 1rem',
                  fontSize: '0.85rem',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.4rem' }}>
                WHATSAPP / PHONE NUMBER *
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => onChange('phone', e.target.value)}
                placeholder="e.g. +62 812 3456 7890"
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '4px',
                  color: '#fff',
                  padding: '0.8rem 1rem',
                  fontSize: '0.85rem',
                  outline: 'none',
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', color: '#9ca3af', display: 'block', marginBottom: '0.4rem' }}>
                COMPANY / BRAND NAME
              </label>
              <input
                type="text"
                value={formData.company || ''}
                onChange={(e) => onChange('company', e.target.value)}
                placeholder="e.g. PT Pertamina / Brand Agency"
                style={{
                  width: '100%',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '4px',
                  color: '#fff',
                  padding: '0.8rem 1rem',
                  fontSize: '0.85rem',
                  outline: 'none',
                }}
              />
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};
