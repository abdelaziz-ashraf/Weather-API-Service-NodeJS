const asyncHandler = require('express-async-handler');
const WeatherFactory = require('../factory/WeatherFactory');

module.exports.getWeatherByCity = asyncHandler(async (req, res) => {
    const { city, provider } = req.query;

    if(!city) {
        res.status(400).json({ message: 'City name is required' });
    }

    const adapter = WeatherFactory.getProvider(provider);
    const weatherData = await adapter.getWeatherByCity(city);

    res.status(200).json(weatherData);

}); 