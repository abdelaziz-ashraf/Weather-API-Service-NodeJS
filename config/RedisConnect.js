const redis = require('redis');

function redisConnectClient() {
    const client = redis.createClient();
    client.on('error', (err) => console.log('Redis Client Error', err));
    client.connect().then(() => console.log('Connected to Redis!'));
    return client;
}

module.exports = {
    redisConnectClient
}

