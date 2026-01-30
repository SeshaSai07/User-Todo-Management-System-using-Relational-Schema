import express from 'express';
import { signupUser, deleteUser } from '../controllers/userController.js';
import { userSignupValidation } from '../validations/userValidation.js';

const router = express.Router();

router.post('/signup', userSignupValidation, signupUser);
router.delete('/:userId', deleteUser);

export default router;