const request    = require('supertest');
const mongoose   = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { app }    = require('../src/app');

// 🧠 MongoMemoryServer nedir?
// Gerçek MongoDB kurmadan, RAM'de çalışan sahte bir MongoDB.
// Testler hızlı çalışır, dış bağımlılık olmaz.
// Test bitince RAM'den silinir, temiz kalır.

let mongoServer;

// Tüm testler başlamadan önce çalışır
beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri   = mongoServer.getUri();
  await mongoose.connect(uri);
});

// Tüm testler bittikten sonra çalışır
afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

// Her testten sonra veritabanını temizle
afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});

describe('Products API', () => {

  // ── SAĞLIK KONTROLÜ ──────────────────────────────
  test('GET /health → 200 döndürmeli', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });

  // ── ÜRÜN LİSTESİ ─────────────────────────────────
  test('GET /products → başarılı dönmeli', async () => {
    const res = await request(app).get('/products');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  // ── ÜRÜN EKLEME ───────────────────────────────────
  test('POST /products → yeni ürün eklemeli', async () => {
    const newProduct = {
      name:        'Test Ürünü',
      description: 'Bu bir test ürünüdür',
      price:       99.99,
      category:    'elektronik',
      stock:       10
    };

    const res = await request(app)
      .post('/products')
      .send(newProduct);

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe('Test Ürünü');
    expect(res.body.data.price).toBe(99.99);
  });

  // ── EKSİK ALAN ────────────────────────────────────
  test('POST /products → zorunlu alan eksikse 400 döndürmeli', async () => {
    const res = await request(app)
      .post('/products')
      .send({ name: 'Eksik ürün' });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  // ── OLMAYAN ÜRÜN ──────────────────────────────────
  test('GET /products/:id → olmayan ürün 404 döndürmeli', async () => {
    const res = await request(app)
      .get('/products/000000000000000000000000');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  // ── 404 ───────────────────────────────────────────
  test('GET /olmayan-sayfa → 404 döndürmeli', async () => {
    const res = await request(app).get('/olmayan-sayfa');
    expect(res.statusCode).toBe(404);
  });

});