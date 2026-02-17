import express from 'express';
import * as publicController from '../controllers/publicController.js';

const router = express.Router();

//public listing details, including seller info and bid history
router.get('/listings/:id', publicController.getListingById);

//search listings /search?q=rolex&minPrice=1000&maxPrice=10000&page=1&limit=10 , all the spaces are optional
router.get('/search', publicController.searchListings);

//public seller profile
router.get('/sellers/:id', publicController.getSellerById);

//get category map
router.get('/categories', publicController.getCategories);

export default router;