import React, { useState, useEffect, useRef } from "react";

/**
 * Simple floating chatbot component.
 *
 * Kept for future use — currently replaced on the homepage by WhatsAppFloatingButton.
 *
 * Features:
 *  • Floating button at bottom‑right that toggles the chat window.
 *  • Chat UI with message list, input field and send button.
 *  • Calls the Vercel API route `/api/chat` which forwards the request to OpenRouter.
 *  • Uses Tailwind CSS for styling – the project already uses Tailwind.
 */
export default function Chatbot() {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>(
        []
    );
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Scroll to the newest message when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim()) return;
        const userMessage = input.trim();
        setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
        setInput("");
        setLoading(true);
        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: userMessage }),
            });
            if (!res.ok) throw new Error(`API error ${res.status}`);
            const data = await res.json();
            const reply = data.reply ?? "";
            setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
        } catch (err) {
            console.error(err);
            setMessages((prev) => [
                ...prev,
                { role: "assistant", content: "Sorry, something went wrong. Please try again later." },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            void sendMessage();
        }
    };

    return (
        <>
            {/* Floating button */}
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="fixed z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#F1BF0A] text-white shadow-lg hover:bg-[#e0a800]"
                style={{
                    bottom: "max(1rem, env(safe-area-inset-bottom))",
                    right: "max(1rem, env(safe-area-inset-right))",
                }}
                aria-label="Open chat"
            >
                💬
            </button>

            {/* Chat popup – hidden when not open */}
            {open && (
                <div
                    className="fixed z-40 flex h-[min(480px,calc(100dvh-6rem))] w-[min(360px,calc(100vw-2rem))] flex-col rounded-lg border border-gray-200 bg-white shadow-xl"
                    style={{
                        bottom: "calc(4.5rem + env(safe-area-inset-bottom, 0px))",
                        right: "max(1rem, env(safe-area-inset-right))",
                    }}
                    data-lenis-prevent
                >
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-gray-200 p-3">
                        <h2 className="text-lg font-medium text-gray-800">Unichem AI</h2>
                        <button
                            onClick={() => setOpen(false)}
                            className="text-gray-500 hover:text-gray-700"
                            aria-label="Close chat"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Message list */}
                    <div className="flex-1 overflow-y-auto p-3">
                        {messages.map((msg, idx) => (
                            <div
                                key={idx}
                                className={`mb-2 flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`max-w-[80%] rounded-lg p-2 text-sm ${msg.role === "user" ? "bg-[#F1BF0A] text-white" : "bg-gray-100 text-gray-800"}`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="mb-2 flex justify-start">
                                <div className="rounded-lg bg-gray-100 p-2 text-sm text-gray-600">Thinking…</div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input area */}
                    <div className="border-t border-gray-200 p-3">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Ask a question…"
                                className="flex-1 rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#F1BF0A]"
                                disabled={loading}
                            />
                            <button
                                onClick={() => void sendMessage()}
                                disabled={loading || !input.trim()}
                                className="rounded bg-[#F1BF0A] px-4 py-2 text-white hover:bg-[#e0a800] disabled:opacity-50"
                            >
                                Send
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

