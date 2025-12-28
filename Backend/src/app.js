const express = require('express');
const cors = require('cors');
const errorHandler = require('./middlewares/errorHandler');

const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const settingsRoutes = require('./routes/settings.routes');

const app = express();

app.use(cors({
    origin: ['http://localhost:5173',
        'https://sugarrushshop.vercel.app'],
    credentials: true,
}));

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/settings', settingsRoutes);

app.use(errorHandler);

module.exports = app;
