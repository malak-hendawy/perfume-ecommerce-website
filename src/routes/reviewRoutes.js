const express = require("express");
const router = express.Router();

const reviewController = require("../controllers/reviewController");
const { requireLoginApi } = require("../middleware/authMiddleware");

router.get("/:productId", reviewController.getProductReviews);
router.post("/:productId", requireLoginApi, reviewController.addReview);


module.exports = router;
