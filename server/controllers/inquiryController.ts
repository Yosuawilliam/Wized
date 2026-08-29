import { Request, Response } from 'express';
import Inquiry from '../models/Inquiry.js';

export const createInquiry = async (req: Request, res: Response) => {
  try {
    const inquiry = new Inquiry(req.body);
    const saved = await inquiry.save();
    res.status(201).json({
      success: true,
      message: 'Permintaan proyek berhasil terkirim. Tim WIZED akan menghubungi Anda dalam 24 jam.',
      data: saved
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getInquiries = async (req: Request, res: Response) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateInquiryStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const updated = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
