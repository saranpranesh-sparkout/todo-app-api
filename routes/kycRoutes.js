import express from 'express';
import { protect, admin } from '../middlewares/authMiddleware.js';
import upload from '../middlewares/uploadMiddleware.js';
import { uploadKYC, getKYCStatus, approveKYC, rejectKYC } from '../controllers/kycController.js';
const router = express.Router();
router.post('/upload', protect, upload.single('documents',), uploadKYC);
router.get('/status', protect, getKYCStatus);
router.get('/all', protect, admin, getKYCStatus); 
router.put('/approve/:id', protect, admin, approveKYC);
router.put('/reject/:id', protect, admin, rejectKYC);

export default router;
