// backend/config/db.js
import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose.connect('mongodb+srv://Harshanth7:Hublot007@cluster0.cm841bh.mongodb.net/FoodDelieveryWebApp')
    .then(() => console.log("DB Connected"))
    .catch((err) => console.error("MongoDB connection error:", err));
};
