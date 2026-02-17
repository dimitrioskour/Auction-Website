import express from 'express';
import authTokenAccess from '../middleware/auth/authTokenAccess.js';
import validate from '../middleware/validation/validate.js';
import { updateUserSchema } from '../middleware/validation/userSchema.js';
import * as userController from '../controllers/userController.js';

const router = express.Router();

router.use(authTokenAccess)

//user/profile view/update/delete
router.get('/profile/:id?', userController.getProfile);
router.put('/profile', validate(updateUserSchema), userController.updateUser);
router.delete('/profile', userController.deleteUser);

//user/purchases
router.get('/purchases', userController.getMyPurchases);

//user/sales
router.get('/myListings', userController.getMyListings);

router.post('/rating', userController.rateUser);
export default router;
