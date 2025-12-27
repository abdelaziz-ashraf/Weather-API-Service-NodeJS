const VisualCrossingAdapter = require('../adapters/weather/VisualCrossingAdapter');
const TestAdapter = require('../adapters/weather/testAdapter');

class WeatherFactory {
    static getProvider(providerName) {
        switch (providerName) {
            case 'visualcrossing':
                return new VisualCrossingAdapter();
            case 'test':
                return new TestAdapter();
            default:
                return new VisualCrossingAdapter();
        }
    }
}

module.exports = WeatherFactory;