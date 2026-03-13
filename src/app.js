import express from "express";
import bookRoutes from "./infrastructure/routes/BookRoutes.js";
import {bookController} from "./infrastructure/config/Container.js";

const app = express();
app.use(express.json());

app.use("/api",bookRoutes(bookController));

export default app;