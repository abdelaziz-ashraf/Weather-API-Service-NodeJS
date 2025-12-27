const BaseAdapter = require('./BaseAdapter');
const { redisConnectClient } = require('../../config/RedisConnect');

const redisClient = redisConnectClient();

class VisualCrossingAdapter extends BaseAdapter {
    async getWeatherByCity(cityName) {
        const apiKey = process.env.VISUAL_CROSSING_API_KEY;
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cityName}/today?unitGroup=metric&key=${apiKey}&contentType=json`
        
        const response = await fetch(url);
        if(!response.ok) {
            throw new Error('Failed to fetch weather data using Visual Crossing API');
        }

        const data = await response.json();
        const ApiResponse = this.formatWeatherData(cityName, data.currentConditions.temp, data.currentConditions.conditions, 'Visual Crossing');
        redisClient.set(`weather:${cityName}-visualCrossing`, JSON.stringify(ApiResponse), {
            EX: 3600 // Cache for 1 hour
        });
        return ApiResponse;
    }
}
 
module.exports = VisualCrossingAdapter;