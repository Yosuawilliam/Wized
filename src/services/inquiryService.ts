import { fetchApi } from './api';
import { InquiryData, Inquiry } from '../types/inquiry';

export const inquiryService = {
  createInquiry: (data: InquiryData): Promise<{ success: boolean; message: string; data: Inquiry }> => {
    return fetchApi('/inquiries', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getInquiries: (): Promise<Inquiry[]> => {
    return fetchApi<Inquiry[]>('/inquiries');
  },

  updateStatus: (id: string, status: Inquiry['status']): Promise<Inquiry> => {
    return fetchApi<Inquiry>(`/inquiries/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },
};
