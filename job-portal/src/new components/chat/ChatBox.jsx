
import { useState } from "react";

export default function ChatBox() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (!text.trim()) return;

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        id: Date.now(),
        content: text.trim(),
      },
    ]);

    setText("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <section className="bg-white p-5 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-4">
        Chat Box
      </h2>

      <div className="border rounded-lg p-3 h-40 mb-4 overflow-y-auto">
        {messages.length === 0 ? (
          <p className="text-gray-400">
            No messages yet...
          </p>
        ) : (
          messages.map((item) => (
            <div
              key={item.id}
              className="bg-blue-100 p-2 rounded-lg mb-2"
            >
              {item.content}
            </div>
          ))
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Write your message..."
          className="border flex-1 p-2 rounded-lg"
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700"
        >
          Send
        </button>
      </div>
    </section>
  );
}