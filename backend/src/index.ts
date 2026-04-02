import "dotenv/config";
import express from "express";
import cors from "cors";
import booksRouter from "./routes/books.js";

// フェイルファスト: GOOGLE_BOOKS_API_KEY の存在チェック
if (!process.env.GOOGLE_BOOKS_API_KEY) {
  console.error(
    "Error: GOOGLE_BOOKS_API_KEY is not set. Please create backend/.env from backend/.env.example and set the API key."
  );
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

app.use("/api/books", booksRouter);

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${String(PORT)}`);
});
