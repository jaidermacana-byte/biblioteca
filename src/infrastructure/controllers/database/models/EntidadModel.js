import { Schema, model } from "mongoose";

const bookSchema = new Schema({
  title:   { type: String, required: true, unique: true },
  price: { type: Number, required: true },
});

export default model("Book", bookSchema);