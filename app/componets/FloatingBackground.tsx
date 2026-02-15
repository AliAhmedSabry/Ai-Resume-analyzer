import { useEffect, useState } from "react";

const companies = [
    "Microsoft",
    "Google",
    "Amazon",
    "Meta",
    "Apple",
    "Netflix",
    "OpenAI",
    "Tesla",
    "IBM",
    "Adobe",
];

const FloatingBackground = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <div className={`floating-bg ${mounted ? "fade-in-bg" : ""}`}>

            {/* Gradient Glow Layer */}
            <div className="floating-gradient" />

            {/* Bubble Layer */}
            <div className="floating-bubbles">
                <span />
                <span />
                <span />
                <span />
            </div>

            {/* Company Names */}
            {companies.map((company, i) => (
                <span
                    key={i}
                    className="floating-company-advanced"
                    style={{
                        top: `${10 + i * 8}%`,
                        left: `${(i * 13) % 90}%`,
                        animationDelay: `${i * 2}s`,
                    }}
                >
          {company}
        </span>
            ))}
        </div>
    );
};

export default FloatingBackground;
