import express from "express";
import path from "path";
import fileUpload from "express-fileupload";
import { fileURLToPath } from "url";

import userRoutes from "./src/routes/userRoutes.js";
import courseRoutes from "./src/routes/courseRoutes.js";
import connectDB from "./src/config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 4000;

const app = express();

app.use(express.json());
app.use(fileUpload({ createParentPath: true }));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));

connectDB()

app.use("/api", userRoutes);
app.use("/api", courseRoutes);

app.listen(PORT, () => {
    console.log("Сервер успешно запущен на порту: " + PORT);
});



