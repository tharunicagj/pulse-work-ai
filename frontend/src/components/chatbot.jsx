import { useState } from "react";
import { sendMessage } from "../services/chatbotApi";

function Chatbot() {

    const [message, setMessage] = useState("");

    const [chat, setChat] = useState([
        {
            sender: "ai",
            text: "Hello! Welcome to RentEasy AI Assistant. I can help you with property rentals, rent details, tenants, and property management. How can I help you?"
        }
    ]);

    const [loading, setLoading] = useState(false);

    const handleSend = async () => {

        if (!message.trim() || loading) return;

        const userMessage = message.trim();

        setChat(prev => [
            ...prev,
            { sender: "user", text: userMessage }
        ]);

        setMessage("");
        setLoading(true);

        try {

            const result = await sendMessage(userMessage);

            setChat(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: result.response ||
                         result.message ||
                         "No response received."
                }
            ]);

        } catch (error) {

            console.error("Chatbot Error:", error);

            setChat(prev => [
                ...prev,
                {
                    sender: "ai",
                    text: "Sorry! Unable to connect to RentEasy AI. Please try again."
                }
            ]);

        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="max-w-3xl mx-auto mt-8 bg-white rounded-2xl shadow-lg p-6">

            {/* Heading */}
            <div className="text-center mb-6">

                <h2 className="text-3xl font-bold text-blue-700">
                    RentEasy AI Assistant
                </h2>

                <p className="text-gray-500 mt-2">
                    Your Smart Property Rental Assistant
                </p>

            </div>

            {/* Chat Messages */}
            <div className="h-96 overflow-y-auto border rounded-xl p-4 space-y-4 mb-4 bg-gray-50">

                {chat.map((item, index) => (

                    <div
                        key={index}
                        className={`w-fit max-w-[80%] p-3 rounded-xl ${
                            item.sender === "user"
                                ? "bg-blue-600 text-white ml-auto"
                                : "bg-blue-100 text-gray-800"
                        }`}
                    >

                        <p className="text-sm font-semibold mb-1">
                            {item.sender === "user" ? "You" : "RentEasy AI"}
                        </p>

                        <p>{item.text}</p>

                    </div>

                ))}

                {loading && (

                    <p className="text-sm text-gray-500">
                        RentEasy AI is typing...
                    </p>

                )}

            </div>

            {/* Message Input */}
            <div className="flex gap-2">

                <input
                    type="text"
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleSend()}
                    placeholder="Ask about properties, rent or tenants..."
                    className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
                />

                <button
                    onClick={handleSend}
                    disabled={loading || !message.trim()}
                    className="bg-blue-600 text-white px-6 rounded-xl hover:bg-blue-700 disabled:opacity-50"
                >
                    Send
                </button>

            </div>

            <p className="text-xs text-gray-400 text-center mt-4">
                Powered by RentEasy AI
            </p>

        </div>

    );
}

export default Chatbot;