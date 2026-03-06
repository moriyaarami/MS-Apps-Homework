const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/images', require('./routes/imagesRoutes'));

module.exports = app;