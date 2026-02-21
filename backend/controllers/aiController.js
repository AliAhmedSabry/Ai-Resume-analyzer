import { askGemini } from "../services/geminiService.js";


// 💬 CHAT
export const chatWithDocument = async (req, res) => {
    try {
        const { message, documentText } = req.body;

        const prompt = `
    Answer using ONLY this document:

    ${documentText}

    Question:
    ${message}
    `;

        const reply = await askGemini(prompt);

        res.json({ reply });

    } catch (error) {
        console.error("CHAT ERROR:", error);
        res.status(500).json({ message: "Chat AI Error" });
    }
};



// 🧠 FLASHCARDS
export const generateFlashcards = async (req, res) => {
    try {
        const { documentText } = req.body;

        let prompt = `
    Create 10 flashcards.

    Return ONLY JSON:
    [
      { "question": "...", "answer": "..." }
    ]

    TEXT:
    ${documentText}
    `;

        let reply = await askGemini(prompt);

        reply = reply.replace(/```json/g, "").replace(/```/g, "");

        const flashcards = JSON.parse(reply);

        res.json({ flashcards });

    } catch (error) {
        console.error("FLASHCARD ERROR:", error);
        res.status(500).json({ message: "Flashcard AI Error" });
    }
};



// 📝 QUIZ
export const generateQuiz = async (req, res) => {
    try {
        const { documentText } = req.body;

        let prompt = `
    Create 5 MCQ questions.

    Return ONLY JSON:
    [
      {
        "question": "...",
        "options": ["A", "B", "C", "D"],
        "correctAnswer": "A"
      }
    ]

    TEXT:
    ${documentText}
    `;

        let reply = await askGemini(prompt);

        reply = reply.replace(/```json/g, "").replace(/```/g, "");

        const quiz = JSON.parse(reply);

        res.json({ quiz });

    } catch (error) {
        console.error("QUIZ ERROR:", error);
        res.status(500).json({ message: "Quiz AI Error" });
    }
};
