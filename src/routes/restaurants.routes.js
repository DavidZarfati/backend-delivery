const express = require('express');
const router = express.Router();
const restaurantsController = require('../controllers/restaurants.controller');

router.get('/', restaurantsController.getAll);
router.get('/:id', restaurantsController.getById);

module.exports = router;
