import { io } from "socket.io-client";

export const socket = io("http://localhost:5000");

export const sendMessage = (chatId, senderId, text) => {
    socket.emit("sendMessage", { chatId, senderId, text });
};

export const subscribeToMessages = (callback) => {
    socket.on("receiveMessage", callback);
};
