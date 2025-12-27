const BaseAdapter = require('./BaseAdapter');

class TestAdapter extends BaseAdapter {
    async getWeatherByCity(cityName) {
        return this.formatWeatherData(cityName, 25, 'Sunny', 'Test Adapter');
    }
}

module.exports = TestAdapter;