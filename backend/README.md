# Kampüs Etkinlikleri — Backend REST API (Sprint 10 — Kayıt, Giriş, JWT & Sahiplik)

**Öğrenci:** Sueda Ongun  
**Öğrenci No:** 2311012082  

## Kurulum ve Çalıştırma

```bash
cd backend
npm install
# .env.example dosyasını .env olarak kopyalayıp kendi MONGODB_URI ve JWT_SECRET değerlerinizi yazın
npm run seed    # Seed kullanıcısı + 6 etkinlik ekler (2'si geçmiş tarihli)
npm run dev     # Geliştirme sunucusunu başlatır (node --watch src/server.js)
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde başlar (`.env` dosyasından okunur). `JWT_SECRET` tanımlı değilse sunucu hata vererek durur.

---

## REST API Sözleşmesi

### Auth Uç Noktaları

| Method | Endpoint | Yetki | Başarılı | Hata | Açıklama |
|---|---|:---:|:---:|:---:|---|
| **POST** | `/auth/register` | Açık | `201` | `400, 409` | Yeni kullanıcı kaydı (parola bcrypt ile hash'lenir, yanıtta `passwordHash` yoktur) |
| **POST** | `/auth/login` | Açık | `200` | `401` | `{ token, user }` döner (yanlış parola ve olmayan e-posta aynı mesajla `401`) |
| **GET** | `/auth/me` | `Bearer Token` | `200` | `401` | Geçerli JWT token sahibini döndürür |

### Etkinlik & Sağlık Uç Noktaları

| Method | Endpoint | Yetki | Başarılı | Hata | Açıklama |
|---|---|:---:|:---:|:---:|---|
| **GET** | `/health` | Açık | `200` | — | Sağlık kontrolü ve öğrenci no (`2311012082`) |
| **GET** | `/events` | Açık | `200` | — | Tüm etkinlikler (`?search=&category=` filtreli) |
| **GET** | `/events/upcoming` | Açık | `200` | — | Yaklaşan etkinlikler (bugün ve sonrası, tarihe göre sıralı) |
| **GET** | `/events/:id` | Açık | `200` | `404` | Tek etkinlik detayı (olmayan ya da geçersiz id `404`) |
| **POST** | `/events` | `Bearer Token` | `201` | `400, 401` | Yeni etkinlik ekleme (`owner` token'dan gelir, body'deki yok sayılır) |
| **PATCH** | `/events/:id` | `Bearer Token` (Sahibi) | `200` | `400, 401, 403, 404` | Güncelleme (başkasının etkinliği `403`, `_id`/`owner` değiştirilemez) |
| **DELETE** | `/events/:id` | `Bearer Token` (Sahibi) | `204` | `401, 403, 404` | Etkinlik silme (başkasının etkinliği `403`, gövdesiz `204`) |

### Standart Hata Formatı
```json
{
  "error": {
    "message": "Hata açıklaması"
  }
}
```

### Tarih Formatı
Tarihler API'de her yerde `"GG-AA-YYYY"` (örn. `"15-10-2026"`) biçimindedir. Veritabanında gerçek `Date` nesnesi olarak saklanır.

---

## Test & Doğrulama (Postman / Newman)

```bash
npm test
# veya
newman run requests/kampus-api.json
```

- **Sonuçlar:** `32 istek, 53 test, 0 hata` (`backend/requests/run-results.json`).

---

## Klasör Yapısı

```
backend/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── auth-controller.js
│   │   └── event-controller.js
│   ├── data/
│   │   └── seed-events.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── event-model.js
│   │   └── user-model.js
│   ├── routes/
│   │   ├── auth-routes.js
│   │   ├── event-routes.js
│   │   └── health-route.js
│   ├── utils/
│   │   └── date.js
│   ├── app.js
│   ├── seed.js
│   └── server.js
├── requests/
│   ├── kampus-api.json
│   └── run-results.json
├── .env.example
├── .gitignore
├── package.json
└── README.md
```
