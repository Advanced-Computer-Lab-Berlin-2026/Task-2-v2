
import express from 'express';

import {
  createReview,
  getAllReviews,
  getReview,
  getPopularMeals,
} from '../controllers/reviewController.js';

const router = express.Router();

router.post('/', createReview);

router.get('/', getAllReviews);

// IMPORTANT: popular must come before :id
router.get('/popular', getPopularMeals);

router.get('/:id', getReview);

export default router;
