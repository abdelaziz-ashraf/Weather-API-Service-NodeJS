const router = require('express').Router();
const { getWeatherByCity } = require('../controllers/weatherController');

router.get(
    '/city',
    // todo : checkAuth,
    getWeatherByCity
)

module.exports = router;