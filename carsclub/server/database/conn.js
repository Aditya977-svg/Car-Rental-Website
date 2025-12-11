const mongoose = require('mongoose');

const DB =
  process.env.DATABASE ||
  "mongodb+srv://adiakibiradar:zxcvbnmzxcvbnm@cluster0.gmjr5jn.mongodb.net/carsclub?retryWrites=true&w=majority&appName=Cluster0";

async function connectDB() {
  try {
    await mongoose.connect(DB);
    console.log("✅ MongoDB connection successful");
  } catch (error) {
    console.log("❌ MongoDB connection failed");
    console.error(error);
  }
}

connectDB();
