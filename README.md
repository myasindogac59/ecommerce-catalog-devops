# 🛒 E-Ticaret Katalog — CI Pipeline

![Jenkins](https://img.shields.io/badge/Jenkins-D24939?style=for-the-badge&logo=jenkins&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

> 🚀 10 Adımlı DevOps Serisi — Proje 4/10

## 📌 Proje Hakkında

E-Ticaret ürün kataloğu uygulaması. 
Jenkins CI pipeline ile her kod değişikliğinde 
otomatik test ve build alınıyor.

## 🏗️ Mimari
```
GitHub Push
     ↓
Jenkins Pipeline
     ↓
✅ Checkout → Install → Test → Build
```

## 🚀 Çalıştır
```bash
git clone https://github.com/myasindogac59/ecommerce-catalog-devops.git
cd ecommerce-catalog-devops
docker compose up -d --build
```

## 🧪 Test
```bash
npm test
```

## 📡 API Endpoints

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/health` | Sağlık kontrolü |
| GET | `/products` | Tüm ürünler |
| GET | `/products?category=elektronik` | Kategori filtrele |
| POST | `/products` | Ürün ekle |
| PUT | `/products/:id` | Ürün güncelle |
| DELETE | `/products/:id` | Ürün sil |

## 🧠 Öğrenilenler

- Jenkins Pipeline (Jenkinsfile)
- CI (Continuous Integration) kavramı
- Jest ile otomatik test yazımı
- MongoDB Memory Server ile test izolasyonu
- Multi-stage Docker build
