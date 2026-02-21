import { useState } from "react";
import { motion } from "framer-motion";

interface Props {
    question: string;
    answer: string;
}

const Flashcard = ({ question, answer }: Props) => {
    const [flipped, setFlipped] = useState(false);

    return (
        <motion.div
            onClick={() => setFlipped(!flipped)}
            className="bg-cardbg w-96 h-56 rounded-2xl flex items-center justify-center cursor-pointer shadow-lg"
            whileHover={{ scale: 1.05 }}
        >
            <p className="text-center text-lg px-4">
                {flipped ? answer : question}
            </p>
        </motion.div>
    );
};

export default Flashcard;
