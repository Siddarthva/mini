import React, { useState } from "react";
import Card from "../components/ui/Card";
import messages from "../data/messages";

export default function InboxPage() {
  const [activeMessage, setActiveMessage] = useState(null);

  return (
    <div className="flex gap-6 w-full max-w-6xl mx-auto">
      
      {/* LEFT PANEL - Message list */}
      <Card className="w-1/3 p-4 h-[500px] overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">Messages</h2>

        {messages.map((msg) => (
          <div
            key={msg.id}
            onClick={() => setActiveMessage(msg)}
            className={`p-3 border-b cursor-pointer hover:bg-gray-100 transition ${
              activeMessage?.id === msg.id ? "bg-gray-200" : ""
            }`}
          >
            <p className="font-medium">{msg.sender}</p>
            <p className="text-sm text-gray-500 truncate">{msg.preview}</p>
          </div>
        ))}
      </Card>

      {/* RIGHT PANEL - Chat Detail */}
      <Card className="w-2/3 p-6 h-[500px] flex flex-col justify-between">

        {activeMessage ? (
          <>
            <div>
              <h2 className="font-semibold text-lg mb-2">
                {activeMessage.sender}
              </h2>
              <p className="text-sm text-gray-600 mb-6">
                {new Date(activeMessage.timestamp).toLocaleString()}
              </p>

              <p className="text-base text-gray-800 whitespace-pre-wrap">
                {activeMessage.fullMessage}
              </p>
            </div>

            {/* Input Box */}
            <div className="flex gap-2 mt-4">
              <input
                className="flex-grow border rounded-xl p-2 text-sm"
                placeholder="Type a message..."
              />
              <button className="bg-black text-white px-4 rounded-xl text-sm">
                Send
              </button>
            </div>
          </>
        ) : (
          <div className="flex justify-center items-center h-full text-gray-400">
            <span className="text-5xl">💬</span>
          </div>
        )}
      </Card>

    </div>
  );
}
