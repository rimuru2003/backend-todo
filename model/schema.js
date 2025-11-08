import mongoose from "mongoose";

const Schema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  // category: { type: Boolean, required: true, default:false },
  createdAt: { type: Number, default: Date.now() },
});

export const todoschema = mongoose.model("user", Schema);
