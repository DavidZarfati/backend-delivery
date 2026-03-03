const restaurantsModel = require('../models/restaurants.model');
const createError = require('../utils/createError');

exports.getAll = async (req, res, next) => {
    try {
        const restaurants = await restaurantsModel.findAll();
        res.json(restaurants);
    } catch (err) {
        next(err);
    }
};

exports.getById = async (req, res, next) => {
    try {
        const restaurant = await restaurantsModel.findById(req.params.id);
        if (!restaurant) {
            return next(createError(404, 'Ristorante non trovato'));
        }
        res.json(restaurant);
    } catch (err) {
        next(err);
    }
};
