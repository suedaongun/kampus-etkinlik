import mongoose from "mongoose";


const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000
    });
    console.log(`MongoDB bağlandı (Atlas): ${conn.connection.host}`);
    return conn;
  } catch (err) {
    console.log("SRV bağlantısı deneniyor/doğrudan bağlantıya geçiliyor...");
    try {
      const conn = await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 10000
      });
      console.log(`MongoDB bağlandı (Atlas): ${conn.connection.host}`);
      return conn;
    } catch (e2) {
      console.error("MongoDB bağlantı hatası:", e2.message);
      throw e2;
    }
  }
};

export default connectDB;
