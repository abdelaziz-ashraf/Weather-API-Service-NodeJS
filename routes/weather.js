const router = require('express').Router();
const { getWeatherByCity } = require('../controllers/weatherController');
const { checkAuth } = require('../middlewares/auth');
const checkWeatherCache = require('../middlewares/checkCache');

router.get(
    '/city',
    checkAuth,
    checkWeatherCache,
    getWeatherByCity
)

module.exports = router;