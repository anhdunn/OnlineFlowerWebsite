const express = require('express');
const router = express.Router();

const flowerController = require('../controllers/flowerController');

router.get('/flowers', flowerController.getAllFlowers);

router.get('/flowers/:id', flowerController.getFlowerById);

router.get('/reviews/:flowerId', flowerController.getReviews);

router.get('/categories', flowerController.getCategories);

module.exports = router;