const { app, connectDB } = require('./app');

const PORT = process.env.PORT || 3000;


const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor`);
    console.log(`Ortam: ${process.env.NODE_ENV || 'development'}`);
    console.log(`API: http://localhost:${PORT}/products`);
  });
};

startServer();