import { Request, Response } from 'express';
import Estimate from '../models/Estimate.js';

export const calculateEstimate = async (req: Request, res: Response) => {
  try {
    const { projectType, shootingDays, locationsCount, vfxLevel, postProductionTier, clientEmail } = req.body;

    // Production calculation formula based on agency parameters
    let baseRate = 15000000; // IDR 15m base
    if (projectType === 'COMMERCIAL') baseRate = 35000000;
    if (projectType === 'EVENT') baseRate = 20000000;
    if (projectType === 'FILM') baseRate = 50000000;
    if (projectType === 'CORPORATE') baseRate = 25000000;

    const daysMultiplier = Math.max(1, shootingDays) * 12000000;
    const locationFee = Math.max(1, locationsCount) * 4000000;
    
    let vfxMultiplier = 1;
    if (vfxLevel === 'MEDIUM') vfxMultiplier = 1.4;
    if (vfxLevel === 'HIGH') vfxMultiplier = 2.0;

    let postMultiplier = 1;
    if (postProductionTier === 'PREMIUM') postMultiplier = 1.3;
    if (postProductionTier === 'CINEMATIC') postMultiplier = 1.6;

    const subtotal = (baseRate + daysMultiplier + locationFee) * vfxMultiplier * postMultiplier;
    const minCost = Math.round(subtotal * 0.9);
    const maxCost = Math.round(subtotal * 1.2);

    const estimateDoc = new Estimate({
      projectType,
      shootingDays,
      locationsCount,
      vfxLevel,
      postProductionTier,
      estimatedMinCost: minCost,
      estimatedMaxCost: maxCost,
      currency: 'IDR',
      clientEmail
    });

    const saved = await estimateDoc.save();

    res.status(201).json({
      success: true,
      minCost,
      maxCost,
      formattedMin: `Rp ${minCost.toLocaleString('id-ID')}`,
      formattedMax: `Rp ${maxCost.toLocaleString('id-ID')}`,
      data: saved
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getEstimates = async (req: Request, res: Response) => {
  try {
    const estimates = await Estimate.find().sort({ createdAt: -1 });
    res.json(estimates);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
