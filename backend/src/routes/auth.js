import express from 'express';
import validate from '../middleware/validation/validate.js';
import { userRegisterSchema, userLoginSchema } from '../middleware/validation/userSchema.js';
import authTokenAccess from '../middleware/auth/authTokenAccess.js';
import * as authController from '../controllers/authController.js';

const router = express.Router();

// register route
router.post('/register', validate(userRegisterSchema), authController.register);

// login route
router.post('/login', validate(userLoginSchema), authController.login);

// logout route
router.delete('/logout', authTokenAccess, authController.logout);

export default router;
