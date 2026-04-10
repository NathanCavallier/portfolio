import ChatMessage from '../models/ChatMessage.js';
import { getLLMResponse } from '../services/aiService.js'; // Assurez-vous que ce service est correctement implémenté

// @desc    Envoyer un message et obtenir une réponse d'Alice
// @route   POST /api/chat
// @access  Private
async function handleChatMessage(req, res) {
    const { message } = req.body;
    const userId = req.user._id;
    const userSocketId = req.user._id.toString(); // La room de l'utilisateur
    const io = req.app.get('socketio'); // Assurez-vous que 'socketio' est attaché à l'app

    if (!message) {
        return res.status(400).json({ error: 'Le message est requis.' });
    }

    try {
        // 1. Enregistrer le message de l'utilisateur
        const userMessageDoc = await ChatMessage.create({
            user: userId,
            sender: 'user',
            content: message,
        });
        const userMessageSaved = userMessageDoc.toObject(); // Convertir en objet simple


        // Émettre le message utilisateur confirmé au client via Socket.IO
        if (io) { // Vérifier si io est disponible
            io.to(userSocketId).emit('new_message', {
                _id: userMessageSaved._id,
                sender: userMessageSaved.sender,
                content: userMessageSaved.content,
                timestamp: userMessageSaved.timestamp,
                user: userMessageSaved.user // Optionnel, si le client en a besoin
            });
            console.log(`Socket.IO: Message utilisateur émis à la room ${userSocketId}`);
        } else {
            console.warn("Socket.IO non disponible pour émettre le message utilisateur.");
        }


        // 2. Récupérer l'historique récent (vous le faites déjà, peut-être pas nécessaire ici si l'IA le gère)
        const recentHistory = await ChatMessage.find({ user: userId })
            .sort({ timestamp: -1 })
            .limit(10)
            .lean();
        const formattedHistory = recentHistory.reverse().map(msg => ({ sender: msg.sender, content: msg.content }));

        // 3. Obtenir la réponse d'Alice
        const aliceReplyContent = await getLLMResponse(message, formattedHistory);

        // 4. Enregistrer la réponse d'Alice
        const aliceMessageDoc = await ChatMessage.create({
            user: userId,
            sender: 'alice',
            content: aliceReplyContent,
        });
        const aliceMessageSaved = aliceMessageDoc.toObject();

        // Émettre la réponse d'Alice au client via Socket.IO
        if (io) {
            io.to(userSocketId).emit('new_message', {
                _id: aliceMessageSaved._id,
                sender: aliceMessageSaved.sender,
                content: aliceMessageSaved.content,
                timestamp: aliceMessageSaved.timestamp,
                user: aliceMessageSaved.user
            });
            console.log(`Socket.IO: Message d'Alice émis à la room ${userSocketId}`);
        } else {
            console.warn("Socket.IO non disponible pour émettre le message d'Alice.");
        }

        // La réponse HTTP peut maintenant être très simple, voire un 204 No Content,
        // car les messages sont envoyés via Socket.IO.
        // Ou vous pouvez toujours renvoyer quelque chose si le client l'attend.
        res.status(201).json({
            message: "Messages traités et émis via Socket.IO.",
            userMessage: userMessageSaved, // Pour info, le client le reçoit via socket
            aliceReply: aliceMessageSaved // Pour info, le client le reçoit via socket
        });

    } catch (error) {
        console.error("Erreur dans handleChatMessage:", error);
        res.status(500).json({ error: "Une erreur est survenue lors du traitement de votre message." });
    }
}

// @desc    Obtenir l'historique des messages pour l'utilisateur connecté
// @route   GET /api/chat/history
// @access  Private
const getChatHistory = async (req, res) => {
    const userId = req.user._id;
    try {
        const messages = await ChatMessage.find({ user: userId }).sort({ timestamp: 'asc' });
        res.json(messages.map(msg => ({ sender: msg.sender, content: msg.content, timestamp: msg.timestamp, id: msg._id })));
    } catch (error) {
        console.error("Erreur dans getChatHistory:", error);
        res.status(500).json({ error: "Impossible de récupérer l'historique des messages." });
    }
};

export {
    handleChatMessage,
    getChatHistory,
};