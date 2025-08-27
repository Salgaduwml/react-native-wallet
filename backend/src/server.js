import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { initDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
dotenv.config();
import transactionsRouter from "./routes/transactionRoute.js";

const PORT = process.env.PORT || 5001;

const app = express();
app.use(cors());
app.use(rateLimiter);
app.use(express.json());

app.use("/api/transactions", transactionsRouter);

initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
