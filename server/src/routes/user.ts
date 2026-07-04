import { Router } from 'express';
import {
  getProfile,
  updateProfile,
  changePassword,
  deleteAccount,
  uploadAvatar,
} from '../controllers/userController';
import { authenticate, authorize } from '../middleware/auth';
import { updateProfileValidation, changePasswordValidation, handleValidationErrors } from '../middleware/validation';

const router = Router();

router.get('/profile', authenticate, getProfile);
router.put('/profile', authenticate, updateProfileValidation, handleValidationErrors, updateProfile);
router.put('/change-password', authenticate, changePasswordValidation, handleValidationErrors, changePassword);
router.delete('/delete-account', authenticate, deleteAccount);
router.post('/avatar', authenticate, uploadAvatar);

export default router;