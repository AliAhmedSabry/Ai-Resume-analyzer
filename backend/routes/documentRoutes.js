import express from "express";
import {
    chatWithDocument,
    generateFlashcards,
    generateQuiz
} from "../controllers/aiController.js"; // ✅ CORRECT

const router = express.Router();

router.post("/chat", chatWithDocument);
router.post("/flashcards", generateFlashcards);
router.post("/quiz", generateQuiz);

export default router;
