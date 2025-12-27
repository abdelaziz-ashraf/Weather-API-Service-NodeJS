const router = require('express').Router();
const { getWeatherByCity } = require('../controllers/weatherController');
const { checkAuth } = require('../middlewares/auth');

router.get(
    '/city',
    checkAuth,
    getWeatherByCity
)

module.exports = router;