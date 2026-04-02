import { Router } from "express";
import type { Request, Response } from "express";
import { searchBooks } from "../services/booksService.js";

const router = Router();

router.get("/search", async (req: Request, res: Response): Promise<void> => {
  const query = req.query.q;

  if (typeof query !== "string" || query.trim() === "") {
    res.status(400).json({ error: "Query parameter 'q' is required and must not be empty." });
    return;
  }

  try {
    const result = await searchBooks(query.trim());
    res.json(result);
  } catch (err) {
    console.error("Error fetching books:", err);
    res.status(500).json({ error: "Internal server error while fetching books." });
  }
});

export default router;
