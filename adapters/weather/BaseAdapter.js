class BaseAdapter {
    async getWeatherByCity(cityName) {
        throw new Error('Method not implemented');
    }

    formatWeatherData(cityName, temp, condition, source) {
        return {
            cityName,
            temperature: `${temp} °C`,
            condition,
            source, 
        };
    }
}

module.exports = BaseAdapter;