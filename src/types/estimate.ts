export interface EstimateRequest {
  projectType: string;
  shootingDays: number;
  locationsCount: number;
  vfxLevel: string;
  postProductionTier: string;
  clientEmail?: string;
}

export interface EstimateResult {
  minCost: number;
  maxCost: number;
  formattedMin: string;
  formattedMax: string;
}

export interface EstimateRecord extends EstimateRequest, EstimateResult {
  _id: string;
  currency: string;
  createdAt: string;
}
