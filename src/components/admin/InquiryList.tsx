import React, { useEffect, useState } from 'react';
import { Mail, Phone, Calendar, Building, CheckCircle, Clock } from 'lucide-react';
import { inquiryService } from '../../services/inquiryService';
import { Inquiry } from '../../types/inquiry';

export const InquiryList: React.FC = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInquiries();
  }, []);

  const loadInquiries = async () => {
    try {
      setLoading(true);
      const data = await inquiryService.getInquiries();
      setInquiries(data);
    } catch (error) {
      console.error('Failed to load inquiries:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: Inquiry['status']) => {
    try {
      await inquiryService.updateStatus(id, newStatus);
      setInquiries((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status: newStatus } : item))
      );
    } catch (error) {
      console.error('Failed to update inquiry status:', error);
    }
  };

  if (loading) {
    return <div style={{ color: 'var(--text-muted)', padding: '2rem' }}>Loading client inquiries from MongoDB...</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {inquiries.length === 0 ? (
        <div style={{ padding: '3rem', textAlign: 'center', color: '#6b7280', border: '1px dashed rgba(255,255,255,0.1)' }}>
          No inquiries submitted yet. Submit a brief via "START A PROJECT" to test!
        </div>
      ) : (
        inquiries.map((inquiry) => (
          <div
            key={inquiry._id}
            style={{
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '4px',
              padding: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>{inquiry.name}</h4>
                {inquiry.company && (
                  <p style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Building size={14} /> {inquiry.company}
                  </p>
                )}
              </div>

              <select
                value={inquiry.status}
                onChange={(e) => handleStatusChange(inquiry._id, e.target.value as Inquiry['status'])}
                style={{
                  background: '#09090b',
                  color: inquiry.status === 'NEW' ? '#e6c896' : '#10b981',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  padding: '0.4rem 0.8rem',
                  borderRadius: '2px',
                }}
              >
                <option value="NEW">STATUS: NEW</option>
                <option value="REVIEWED">STATUS: REVIEWED</option>
                <option value="CONTACTED">STATUS: CONTACTED</option>
                <option value="ARCHIVED">STATUS: ARCHIVED</option>
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem', marginBottom: '1rem', fontSize: '0.8rem', color: '#9ca3af' }}>
              <div><strong style={{ color: '#fff' }}>Service:</strong> {inquiry.serviceNeeded}</div>
              <div><strong style={{ color: '#fff' }}>Goal:</strong> {inquiry.goal}</div>
              <div><strong style={{ color: '#fff' }}>Budget:</strong> {inquiry.budgetRange}</div>
              <div><strong style={{ color: '#fff' }}>Timeline:</strong> {inquiry.timeline}</div>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '0.75rem 1rem', borderRadius: '4px', marginBottom: '1rem', fontSize: '0.8rem', color: '#d1d5db' }}>
              <strong>Project Details:</strong> {inquiry.projectDetails || 'No additional details provided.'}
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.78rem', color: '#6b7280' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Mail size={14} /> {inquiry.email}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Phone size={14} /> {inquiry.phone}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Clock size={14} /> {new Date(inquiry.createdAt).toLocaleDateString('id-ID')}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};
