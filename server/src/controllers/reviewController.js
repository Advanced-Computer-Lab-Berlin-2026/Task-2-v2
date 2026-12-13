
import { Review } from '../models/Review.js';

// GET /api/reviews
export async function getAllReviews(req, res, next) {
  try {
    const reviews = await Review.find();

    res.status(200).json({ reviews });
  } catch (err) {
    next(err);
  }
}

// GET /api/reviews/:id
export async function getReview(req, res, next) {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: 'Review not found',
      });
    }

    res.status(200).json({ review });
  } catch (err) {
    next(err);
  }
}

// POST /api/reviews
export async function createReview(req, res, next) {
  try {
    const { mealCode, rating, comment, reviewedBy } = req.body;

    const review = await Review.create({
      mealCode,
      rating,
      comment,
      reviewedBy,
    });

    res.status(201).json({ review });
  } catch (err) {
    next(err);
  }
}

// GET /api/reviews/popular?minReviews=2
export async function getPopularMeals(req, res, next) {
  try {
    const minReviews =
      req.query.minReviews === undefined
        ? 2
        : Number(req.query.minReviews);

    if (!Number.isInteger(minReviews) || minReviews <= 0) {
      return res.status(400).json({
        message: 'minReviews must be a positive integer',
      });
    }

    const popular = await Review.aggregate([
      {
        $group: {
          _id: '$mealCode',
          reviewCount: { $sum: 1 },
          averageRating: { $avg: '$rating' },
        },
      },
      {
        $match: {
          reviewCount: { $gte: minReviews },
        },
      },
      {
        $sort: {
          reviewCount: -1,
          _id: 1,
        },
      },
      {
        $project: {
          _id: 0,
          mealCode: '$_id',
          reviewCount: 1,
          averageRating: 1,
        },
      },
    ]);

    res.status(200).json({ popular });
  } catch (err) {
    next(err);
  }
}
