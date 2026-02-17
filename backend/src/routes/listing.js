import express from 'express';
import { createListing, updateListing, deleteListing } from '../controllers/listingController.js';
import authTokenAccess from '../middleware/auth/authTokenAccess.js';
import approvalCheck from '../middleware/auth/aprovalCheck.js';
import validate from '../middleware/validation/validate.js';
import { itemSchema, liveItemUpdateSchema } from '../middleware/validation/itemSchema.js'
import authorizeForItem from '../middleware/auth/authForItem.js';
import bidSchema from '../middleware/validation/bidSchema.js';
import { placeBid, buyNow, deleteBid } from '../controllers/bidController.js'; //  ???

const router = express.Router();

router.use(authTokenAccess, approvalCheck)

// create lisitng
router.post('/', validate(itemSchema), createListing);

//update item
router.put('/:id', authorizeForItem, validate(liveItemUpdateSchema), updateListing);
router.delete('/:id', authorizeForItem, validate(liveItemUpdateSchema), deleteListing)


//bid-buy routes
router.post('/:id/bid', validate(bidSchema), placeBid);
router.post('/:id/buy', buyNow);
router.delete('/bids/:bidId', deleteBid);

export default router;