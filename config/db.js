import mongoose from "mongoose";

export const dbClient = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB_URL);
  } catch (error) {
    console.error(error);

    process.exit(1);
  }
};
