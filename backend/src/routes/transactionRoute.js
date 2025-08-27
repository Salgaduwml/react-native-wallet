import express from "express";
import {
  addTransaction,
  deleteTransaction,
  getTransactions,
  getTransactionSummary,
} from "../controllers/transactionsController.js";

const router = express.Router();

router.post("/", addTransaction);

router.get("/:userId", getTransactions);

router.delete("/:id", deleteTransaction);

router.get("/summary/:userId", getTransactionSummary);

export default router;
