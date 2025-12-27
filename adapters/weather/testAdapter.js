const BaseAdapter = require('./BaseAdapter');
const { redisConnectClient } = require('../../config/RedisConnect');

const redisClient = redisConnectClient();

class TestAdapter extends BaseAdapter {
    async getWeatherByCity(cityName) {
        const apiResponse = this.formatWeatherData(cityName, 25, 'Sunny', 'Test Adapter');
        redisClient.set(`weather:${cityName}-testAdapter`, JSON.stringify(apiResponse), {
            EX: 3600 // Cache for 1 hour
        });
        return apiResponse;
    }
}

module.exports = TestAdapter;