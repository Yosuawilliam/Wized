import { fetchApi } from './api';
import { Service } from '../types/service';

export const serviceService = {
  getServices: (): Promise<Service[]> => {
    return fetchApi<Service[]>('/services');
  },
};
