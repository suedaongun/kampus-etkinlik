import "dotenv/config";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Event from "./models/event-model.js";
import User from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

const seed = async () => {
  try {
    await connectDB();

    console.log("Mevcut etkinlikler ve kullanıcılar temizleniyor...");
    await Event.deleteMany({});
    await User.deleteMany({});
    console.log("Mevcut kayıtlar silindi.");

    const rawPassword = crypto.randomBytes(16).toString("hex");
    const passwordHash = await bcrypt.hash(rawPassword, 10);
    const seedUser = await User.create({
      name: "Kampüs Admin",
      email: "seed@kampus.edu.tr",
      passwordHash
    });
    console.log(`Seed kullanıcısı oluşturuldu: ${seedUser.email}`);

    const eventsWithOwner = seedEvents.map((ev) => ({
      ...ev,
      owner: seedUser._id
    }));

    const created = await Event.insertMany(eventsWithOwner);
    console.log(`${created.length} etkinlik eklendi.`);

    const count = await Event.countDocuments();
    console.log(`Veritabanındaki toplam etkinlik kaydı: ${count}`);

    await mongoose.disconnect();
    console.log("Bağlantı kapatıldı.");
    process.exit(0);
  } catch (err) {
    console.error("Seed hatası:", err.message);
    process.exit(1);
  }
};

seed();
