import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

if (!process.env.JWT_SECRET) {
  console.error("HATA: JWT_SECRET ortam değişkeni tanımlı değil!");
  process.exit(1);
}

if (!process.env.MONGODB_URI) {
  console.error("HATA: MONGODB_URI ortam değişkeni tanımlı değil!");
  process.exit(1);
}

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor`);
    });
  })
  .catch((err) => {
    console.error("Sunucu başlatılamadı:", err.message);
    process.exit(1);
  });
