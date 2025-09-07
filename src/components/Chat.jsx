import React, { useEffect, useState } from 'react';
import { sendMessage, subscribeToMessages } from '../services/socket';

const Chat = ({ chatId, userId }) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');

    useEffect(() => {
        subscribeToMessages(msg => {
            if (msg.chatId === chatId) setMessages(prev => [...prev, msg]);
        });
    }, [chatId]);

    const handleSend = () => {
        sendMessage(chatId, userId, input);
        setInput('');
    };

    return (
        <div>
            <h3>Live Chat</h3>
            <div style={{ border: '1px solid gray', height: '200px', overflowY: 'scroll' }}>
                {messages.map((msg, i) => (
                    <p key={i}><b>{msg.senderId}:</b> {msg.text}</p>
                ))}
            </div>
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
            />
            <button onClick={handleSend}>Send</button>
        </div>
    );
};

export default Chat;
