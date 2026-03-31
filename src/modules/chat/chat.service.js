import Message from "./message.model.js";

export const getMessages = async (limit = 50) => {
    return await Message.find().sort({ createdAt: -1 }).limit(limit);
};

export const sendMessage = async (userId, senderName, text) => {
    const message = await Message.create({
        sender: userId,
        senderName,
        text,
    });
    return message;
};
