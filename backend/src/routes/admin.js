import express from "express";

import authTokenAccess from '../middleware/auth/authTokenAccess.js';
import adminCheck from "../middleware/auth/adminCheck.js";
import * as adminController from '../controllers/adminController.js';
import validate from '../middleware/validation/validate.js';
import { updateUserSchema } from '../middleware/validation/userSchema.js';
import { deleteUser, updateUser } from "../controllers/userController.js";
import { liveItemUpdateSchema } from "../middleware/validation/itemSchema.js";
import { updateListing, deleteListing } from "../controllers/listingController.js";
import { deleteBid } from "../controllers/bidController.js";
import authorizeForItem from "../middleware/auth/authForItem.js";

const router = express.Router();

router.use(authTokenAccess, adminCheck)

///api/admin/users?isApproved=false or true or empty
router.get('/users', adminController.getAllUsers);

//edit users
router.put('/user/:id', validate(updateUserSchema), updateUser);

//approve-disapprove users
router.patch('/user/:id/approval', adminController.changeUserStatus);

//delete users
router.delete('/user/:id', deleteUser);

//update/delete items
router.put('/listing/:id', authorizeForItem, validate(liveItemUpdateSchema), updateListing);
router.delete('/listing/:id', authorizeForItem, deleteListing);
//delete bids
router.delete('/bid/:id', deleteBid);

export default router;
