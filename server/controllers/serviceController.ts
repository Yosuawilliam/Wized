import { Request, Response } from 'express';
import Service from '../models/Service.js';

export const getServices = async (req: Request, res: Response) => {
  try {
    const services = await Service.find().sort({ order: 1 });
    res.json(services);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
