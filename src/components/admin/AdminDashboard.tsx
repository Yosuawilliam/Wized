import React, { useState } from 'react';
import { X, ShieldCheck, Database, FileText, Layers } from 'lucide-react';
import { InquiryList } from './InquiryList';
import { ProjectManager } from './ProjectManager';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'inquiries' | 'projects'>('inquiries');

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1000px',
          background: '#09090c',
          borderRadius: '6px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          overflow: 'hidden',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.95)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div
          style={{
            padding: '1.25rem 2rem',
            background: '#0d0d11',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ShieldCheck size={20} color="var(--accent-gold)" />
            <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>
              WIZED DATABASE MANAGEMENT PORTAL
            </span>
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

        {/* Tab Selection */}
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            padding: '1rem 2rem 0 2rem',
            background: '#09090c',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <button
            onClick={() => setActiveTab('inquiries')}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'inquiries' ? '2px solid var(--accent-gold)' : '2px solid transparent',
              color: activeTab === 'inquiries' ? '#fff' : '#6b7280',
              fontWeight: 700,
              fontSize: '0.85rem',
              paddingBottom: '0.75rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <FileText size={16} />
            CLIENT INQUIRIES (MONGODB)
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === 'projects' ? '2px solid var(--accent-gold)' : '2px solid transparent',
              color: activeTab === 'projects' ? '#fff' : '#6b7280',
              fontWeight: 700,
              fontSize: '0.85rem',
              paddingBottom: '0.75rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <Layers size={16} />
            PORTFOLIO PROJECTS (MONGODB)
          </button>
        </div>

        {/* Content Viewport */}
        <div style={{ padding: '2rem', overflowY: 'auto', flex: 1 }}>
          {activeTab === 'inquiries' ? <InquiryList /> : <ProjectManager />}
        </div>
      </div>
    </div>
  );
};
