# Kampüs Etkinlikleri — Sprint 10 (Kayıt, Giriş, JWT ve Sahiplik)

- **Canlı Yayın Linki (Vercel):** https://suedaongun-frontend.vercel.app/ *(veya https://kampus-etkinlik-krdd.vercel.app)*
- **GitHub Deposu:** https://github.com/suedaongun/kampus-etkinlik
- **Öğrenci:** Sueda Ongun
- **Öğrenci No:** 2311012082 (Tema Tonu: `--ton: 082`)

---

## 📌 Sprint 10 Teslim Kontrol Listesi & Karşılanan Maddeler

| # | Madde | Durum |
|---|-------|:-----:|
| 1 | Yeni kullanıcı kaydı `201` dönüyor; aynı e-posta `409`, eksik/kısa alan `400` alıyor | ✅ |
| 2 | Hiçbir yanıtta `passwordHash` görünmüyor (`toJSON` transform) | ✅ |
| 3 | Veritabanında parolalar düz metin değil, `bcryptjs` hash olarak duruyor | ✅ |
| 4 | Login yanıtı `token` ve `user` alanlarını içeriyor | ✅ |
| 5 | Yanlış parola ve kayıtsız e-posta aynı mesajla `401` alıyor | ✅ |
| 6 | `/auth/me` token olmadan, bozuk token'la, başka secret'la, süresi dolmuş token'la veya `Bearer` öneki olmadan `401` dönüyor | ✅ |
| 7 | Token olmadan etkinlik oluşturulamıyor (`401`) | ✅ |
| 8 | Etkinliğin `owner`'ı token'dan (`req.user.id`) geliyor; body'ye yazılan `owner` dikkate alınmıyor | ✅ |
| 9 | Başkasının etkinliğini değiştirmek veya silmek `403` dönüyor | ✅ |
| 10 | Kendi etkinliğimi güncelleyebiliyor (`200`) ve silebiliyorum (`204`) | ✅ |
| 11 | `.env` repoda yok, kodda yedek `JWT_SECRET` / secret yok (`server.js` secret yoksa durur) | ✅ |
| 12 | Temiz klonda `npm install`, `npm run seed` ve `npm run dev` hatasız çalışıyor | ✅ |

---

## 🚀 Backend Kurulum ve Çalıştırma

```bash
cd backend
npm install
# .env.example dosyasını .env olarak kopyalayıp değerleri girin
npm run seed    # Seed kullanıcısı + 6 etkinlik yükler
npm run dev     # Geliştirme sunucusunu başlatır
```

- **Test Sonucu (`npm test` / Newman):** `32 istek, 53 test, 0 hata` ✅

---

## 📌 Sprint 9 Sözleşmesi & Endpoint'ler

| Method | Endpoint | Yetki | Başarılı | Hata | Durum |
|---|---|:---:|:---:|:---:|:---:|
| **GET** | `/health` | Açık | `200` | — | ✅ |
| **POST** | `/auth/register` | Açık | `201` | `400, 409` | ✅ |
| **POST** | `/auth/login` | Açık | `200` | `401` | ✅ |
| **GET** | `/auth/me` | `Bearer` | `200` | `401` | ✅ |
| **GET** | `/events ?search= & ?category=` | Açık | `200` | — | ✅ |
| **GET** | `/events/upcoming` | Açık | `200` · sıralı | — | ✅ |
| **GET** | `/events/:id` | Açık | `200` | `404` | ✅ |
| **POST** | `/events` | `Bearer` | `201` | `400, 401` | ✅ |
| **PATCH** | `/events/:id` | `Bearer` (Sahibi) | `200` | `400, 401, 403, 404` | ✅ |
| **DELETE** | `/events/:id` | `Bearer` (Sahibi) | `204` | `401, 403, 404` | ✅ |

---

## 📌 Sprint 8 & Sprint 6 Özeti

- **Sprint 8 (MongoDB Atlas):** Ayrı `config/db.js` modülü, Mongoose şeması (`required`, `trim`, `timestamps`, kısıtlar), `npm run seed` (idempotent 6 kayıt).
- **Sprint 6 (Frontend Vize):** 10 React Router sayfası, Context API CRUD, arama/filtreleme, form doğrulama ve responsive tasarım.
