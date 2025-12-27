const redis = require('redis');

function redisConnectClient() {
    const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
    const client = redis.createClient({
        url: redisUrl
    });

    client.on('error', (err) => console.log('Redis Client Error', err));
    client.connect().then(() => console.log('Connected to Redis!'));
    return client;
}

module.exports = {
    redisConnectClient
}

