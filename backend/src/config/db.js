import mongoose from "mongoose";
import dns from "dns";

try {
  dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);
} catch {
  // Sistem DNS'i kullanılmaya devam edilir
}

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI ortam değişkeni tanımlı değil!");
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 15000
    });
    console.log(`MongoDB bağlandı (Atlas): ${conn.connection.host}`);
    return conn;
  } catch (err) {
    console.error("MongoDB bağlantı hatası:", err.message);
    throw err;
  }
};

export default connectDB;
