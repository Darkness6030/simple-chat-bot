import { useState } from "react";

export default function ChatBot() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const sendMessage = () => {
        if (!input.trim()) return;

        const userMessage = { sender: "user", text: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        setIsTyping(true);
        setTimeout(() => {
            const botMessage = {
                sender: "bot",
                text: "Ответ на сообщение... 🤖",
            };
            setMessages((prev) => [...prev, botMessage]);
            setIsTyping(false);
        }, 1400);
    };

    const handleKey = (e) => {
        if (e.key === "Enter") sendMessage();
    };

    return (
        <div
            style={{
                maxWidth: 450,
                margin: "40px auto",
                fontFamily: "Arial, sans-serif",
            }}
        >
            <h2 style={{ textAlign: "center", marginBottom: 10 }}>Простой чат-бот</h2>
            <div
                style={{
                    border: "1px solid #ddd",
                    height: 350,
                    padding: 10,
                    overflowY: "auto",
                    background: "#fafafa",
                    borderRadius: 10,
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                }}
            >
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        style={{
                            textAlign: msg.sender === "user" ? "right" : "left",
                            margin: "10px 0",
                        }}
                    >
                        <div
                            style={{
                                display: "inline-block",
                                padding: "8px 12px",
                                borderRadius: 12,
                                background:
                                    msg.sender === "user" ? "#4e8cff" : "#e0e0e0",
                                color: msg.sender === "user" ? "white" : "black",
                                maxWidth: "80%",
                            }}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}

                {/* Бот печатает... */}
                {isTyping && (
                    <div style={{ marginTop: 10, color: "#888" }}>
                        Бот печатает
                        <span className="dots">
                            <span>.</span>
                            <span>.</span>
                            <span>.</span>
                        </span>
                    </div>
                )}
            </div>

            <div style={{ display: "flex", marginTop: 10, gap: 8 }}>
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKey}
                    placeholder="Введите сообщение..."
                    style={{
                        flex: 1,
                        padding: 10,
                        borderRadius: 8,
                        border: "1px solid #ccc",
                        fontSize: 14,
                    }}
                />
                <button
                    onClick={sendMessage}
                    style={{
                        padding: "10px 16px",
                        borderRadius: 8,
                        border: "none",
                        background: "#4e8cff",
                        color: "white",
                        cursor: "pointer",
                        fontSize: 14,
                    }}
                >
                    ➤
                </button>
            </div>
        </div>
    );
}
