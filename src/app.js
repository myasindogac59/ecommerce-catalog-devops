const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const productRoutes = require('./routes/products');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB bağlantısı başarılı');
  } catch (err) {
    console.error('MongoDB bağlantı hatası:', err.message);
    process.exit(1);
  }
};

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'E-Ticaret Katalog API çalışıyor!',
    mongodb: mongoose.connection.readyState === 1 ? 'Bağlı' : 'Bağlı değil',
    version: '1.0.0'
  });
});

app.use('/products', productRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Sayfa bulunamadı' });
});

module.exports = { app, connectDB };