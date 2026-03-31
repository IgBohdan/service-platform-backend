import * as chatService from "./chat.service.js";

export const listMessages = async (req, res, next) => {
    try {
        const messages = await chatService.getMessages();
        res.json({ status: "success", data: messages.reverse() });
    } catch (error) {
        next(error);
    }
};

export const send = async (req, res, next) => {
    try {
        const { text } = req.body;
        const { id: userId } = req.user;

        // In a real app we might fetch the user's name from the DB
        const senderName = req.user.email ? req.user.email.split("@")[0] : "Користувач";

        const message = await chatService.sendMessage(userId, senderName, text);
        res.status(201).json({ status: "success", data: message });
    } catch (error) {
        next(error);
    }
};
