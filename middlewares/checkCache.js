const { redisConnectClient } = require('../config/RedisConnect');

const redisClient = redisConnectClient();


const checkWeatherCache = async (req, res, next) => {
    const key = `weather:${req.query.city}-${req.query.provider || 'visualCrossing'}`;

    try {
        const data = await redisClient.get(key);
        
        if(data) {
            return res.status(200).json(JSON.parse(data));
        } else {
            next();
        } 
        
    } catch (error) {
        res.status(500).json({ success: false, message: error });
    }
    

}
 
module.exports = checkWeatherCache;