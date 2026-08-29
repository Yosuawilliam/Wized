import { fetchApi } from './api';
import { EstimateRequest, EstimateResult, EstimateRecord } from '../types/estimate';

export const estimateService = {
  calculate: (data: EstimateRequest): Promise<EstimateResult & { data: EstimateRecord }> => {
    return fetchApi('/estimates', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getEstimates: (): Promise<EstimateRecord[]> => {
    return fetchApi<EstimateRecord[]>('/estimates');
  },
};
