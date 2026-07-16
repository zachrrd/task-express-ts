import express from "express";
import mainRoute from "./routes/index";
import { logMiddleware } from "./middlewares/logMiddleware";
import { apiKeyMiddleware } from "./middlewares/apiKeyMiddleware";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();
const port = 3000;

app.use(express.json());

// Gunakan logMiddleware secara global di sini
app.use(logMiddleware);

// Endpoint utama dengan prefix /api dan validasi API Key
app.use("/api", apiKeyMiddleware, mainRoute);

// Global Error Handler di bagian paling bawah
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});