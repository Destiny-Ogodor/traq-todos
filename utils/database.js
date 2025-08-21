import mongoose from "mongoose";
import Category from "../models/category.models";
import { seedDefaultCategories } from "../lib/database/defaultCategories";

let isConnected = false; // track connection status

export const connectToDB = async () => {
  mongoose.set("strictQuery", true);

  if (isConnected) {
    console.log("MongoDB is already connected");
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "share_prompt",
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
    });

    isConnected = true;

    console.log("MongoDB connected");

    const count = await Category.countDocuments();
    if (count === 0) {
      console.log("🌱 Seeding default categories...");
      await seedDefaultCategories();
    }
  } catch (error) {
    console.log(error);
  }
};
