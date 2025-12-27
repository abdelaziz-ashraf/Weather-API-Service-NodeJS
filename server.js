const express = require('express');
require('dotenv').config();

const app = express();

require('./config/DbConnect').DbConnect();


app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/weather', require('./routes/weather'));

app.listen(process.env.PORT || 3000, () => {
    console.log('Running');
})