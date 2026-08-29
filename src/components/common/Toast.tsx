import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        gap: '0.8rem',
        background: type === 'success' ? '#0f291e' : '#3b1212',
        border: `1px solid ${type === 'success' ? '#10b981' : '#ef4444'}`,
        color: '#ffffff',
        padding: '1rem 1.25rem',
        borderRadius: '4px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.7)',
        animation: 'slideUp 0.3s ease-out',
        maxWidth: '450px',
      }}
    >
      {type === 'success' ? (
        <CheckCircle2 size={20} color="#10b981" />
      ) : (
        <AlertCircle size={20} color="#ef4444" />
      )}
      <span style={{ fontSize: '0.85rem', fontWeight: 500, flex: 1 }}>{message}</span>
      <button
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          color: '#9ca3af',
          cursor: 'pointer',
          padding: 0,
        }}
      >
        <X size={16} />
      </button>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
