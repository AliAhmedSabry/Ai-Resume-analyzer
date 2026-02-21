import { useState } from "react";
import { motion } from "framer-motion";

interface Question {
    question: string;
    options: string[];
    correctAnswer: string;
}

interface Props {
    questions: Question[];
}

const QuizUI = ({ questions }: Props) => {
    const [selectedAnswers, setSelectedAnswers] = useState<{
        [key: number]: string;
    }>({});
    const [score, setScore] = useState<number | null>(null);

    const handleSelect = (questionIndex: number, option: string) => {
        setSelectedAnswers({
            ...selectedAnswers,
            [questionIndex]: option,
        });
    };

    const submitQuiz = () => {
        let correct = 0;

        questions.forEach((q, index) => {
            if (selectedAnswers[index] === q.correctAnswer) {
                correct++;
            }
        });

        const finalScore = Math.round((correct / questions.length) * 100);
        setScore(finalScore);
    };

    return (
        <div className="bg-cardbg p-8 rounded-2xl shadow-xl">
            {questions.map((q, i) => (
                <motion.div
                    key={i}
                    className="mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h3 className="text-lg font-semibold mb-4">
                        {i + 1}. {q.question}
                    </h3>

                    {q.options.map((opt, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleSelect(i, opt)}
                            className={`block w-full text-left p-3 rounded-xl mb-3 transition-all
                ${
                                selectedAnswers[i] === opt
                                    ? "bg-primary"
                                    : "bg-darkbg hover:bg-primary/50"
                            }
              `}
                        >
                            {opt}
                        </button>
                    ))}
                </motion.div>
            ))}

            <button
                onClick={submitQuiz}
                className="bg-primary px-6 py-3 rounded-xl font-semibold"
            >
                Submit Quiz
            </button>

            {score !== null && (
                <div className="mt-6 text-2xl font-bold text-primary">
                    Your Score: {score}%
                </div>
            )}
        </div>
    );
};

export default QuizUI;
