import express from "express";
import userRoute from "./routes/userRoute"; // Mengambil dari userRoute

const app = express();
const port = 3000;

// agar req.body dari POST /login bisa dibaca
app.use(express.json());


app.use("/", userRoute);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
