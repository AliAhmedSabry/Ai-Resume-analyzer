import { useState } from "react";
import { motion } from "framer-motion";
import api from "../api/axios.ts";

const ChatUI = () => {
    const [messages, setMessages] = useState<string[]>([]);
    const [input, setInput] = useState("");

    const sendMessage = async () => {
        if (!input) return;

        const { data } = await api.post("/ai/chat", {
            message: input,
            documentText: "Your stored document text here"
        });



        setMessages([...messages, input, data.reply]);
        setInput("");
    };



    return (
        <div className="bg-cardbg p-6 rounded-2xl shadow-lg">
            <div className="h-80 overflow-y-auto mb-4">
                {messages.map((msg, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-primary p-3 rounded-xl mb-2 w-fit"
                    >
                        {msg}
                    </motion.div>
                ))}
            </div>

            <div className="flex gap-3">
                <input
                    className="flex-1 p-3 rounded-xl bg-darkbg"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button
                    onClick={sendMessage}
                    className="bg-primary px-6 rounded-xl"
                >
                    Send
                </button>
            </div>
        </div>
    );
};

export default ChatUI;
