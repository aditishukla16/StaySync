import { useEffect, useState } from "react";
import { getHostels, bookSeat, getMyBookings } from "../services/api";

export default function Dashboard() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  const handleSend = () => {
    if (!newMessage.trim()) return;
    setMessages([
      ...messages,
      { text: newMessage, sender: "You", time: new Date().toLocaleTimeString() },
    ]);
    setNewMessage("");
  };

  const applications = [
    { id: 1, title: "Hostel Room Request", status: "Pending" },
    { id: 2, title: "Maintenance Request", status: "Approved" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">
      <div className="w-full max-w-5xl space-y-8">
        {/* Applications Section */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Applications</h2>
          {applications.length === 0 ? (
            <p className="text-gray-500">No applications yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="flex justify-between items-center p-4 border rounded-lg shadow-sm hover:shadow-lg transition"
                >
                  <span className="font-medium text-gray-700">{app.title}</span>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      app.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : app.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Chat Section */}
        <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Live Chat</h2>
          <div className="p-4 space-y-3 bg-gray-50 rounded-lg">
            {messages.length === 0 ? (
              <p className="text-gray-400 text-sm">No messages yet.</p>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl max-w-xs break-words ${
                    msg.sender === "You"
                      ? "bg-purple-700 text-white self-end ml-auto"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  <div className="text-sm">{msg.text}</div>
                  <div className="text-xs text-gray-300 mt-1 text-right">{msg.time}</div>
                </div>
              ))
            )}
          </div>

          {/* Input area */}
          <div className="flex items-center mt-4">
            <input
              type="text"
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 p-3 border rounded-full focus:ring-2 focus:ring-purple-500 focus:outline-none transition shadow-sm"
            />
            <button
              onClick={handleSend}
              className="ml-3 px-5 py-3 bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-full hover:from-purple-700 hover:to-purple-900 transition shadow-md"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
