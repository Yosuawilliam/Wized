import { Router } from 'express';
import { calculateEstimate, getEstimates } from '../controllers/estimateController.js';

const router = Router();

router.post('/', calculateEstimate);
router.get('/', getEstimates);

export default router;
