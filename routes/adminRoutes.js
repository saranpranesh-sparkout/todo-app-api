import express from 'express';
import { adminLogin, listUsers, blockUser, unblockUser, viewUser, approveKYC, rejectKYC } from '../controllers/adminController.js';
import { protectAdmin } from '../middlewares/adminMiddleware.js';

const router = express.Router();
router.post('/login', adminLogin);
router.get('/users', protectAdmin, listUsers);
router.get('/users/:id', protectAdmin, viewUser);
router.put('/users/:id/block', protectAdmin, blockUser);
router.put('/users/:id/unblock', protectAdmin, unblockUser);
router.put('/users/:id/kyc/approve', protectAdmin, approveKYC);
router.put('/users/:id/kyc/reject', protectAdmin, rejectKYC);

export default router;
