
import { connectMongo } from "./infrastructure/config/mongo.js";
import dot from "dotenv";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('Server running on port 3000');
});

dot.config()
await connectMongo();

