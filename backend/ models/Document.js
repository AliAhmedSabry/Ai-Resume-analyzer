import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        title: String,
        content: String,
        summary: String,
        flashcards: Array,
        quizzes: Array,
        chatHistory: Array
    },
    { timestamps: true }
);

export default mongoose.model("Document", documentSchema);
