// backend/server.js
import dotenv from 'dotenv' // S'assurer que les variables d'env sont chargées
dotenv.config();
import { createServer } from 'http';
import app from './app.js'; // Importe l'application Express configurée
import connectDB from './config/db.js';
import seedAdminUser from './config/seedAdmin.js';
import { Server } from 'socket.io'; // Importer Server de socket.io
import User from './models/User.js';
import jwt from 'jsonwebtoken'; // Importer jsonwebtoken pour la vérification des tokens

const port = process.env.PORT || 5002;

// Crée le serveur HTTP en utilisant l'application Express
const server = createServer(app);

// Initialiser Socket.IO et l'attacher au serveur HTTP
const io = new Server(server, {
    cors: {
        origin: process.env.FRONTEND_URL || "http://localhost:3000", // URL de votre frontend
        methods: ["GET", "POST"]
    }
});

// Middleware d'authentification pour Socket.IO
io.use(async (socket, next) => {
    const token = socket.handshake.auth.token; // Le client enverra le token ici
    if (!token) {
        return next(new Error("Authentification échouée : token manquant."));
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('-password');
        if (!user) {
            return next(new Error("Authentification échouée : utilisateur non trouvé."));
        }
        socket.user = user; // Attacher l'utilisateur à l'objet socket
        next();
    } catch (err) {
        console.error("Erreur d'authentification Socket.IO:", err.message);
        return next(new Error("Authentification échouée : token invalide."));
    }
});

// Logique de connexion Socket.IO
io.on('connection', (socket) => {
    console.log(`Un utilisateur s'est connecté via Socket.IO: ${socket.user.username} (ID: ${socket.id})`);

    // Rejoindre une "room" spécifique à l'utilisateur pour pouvoir lui envoyer des messages ciblés
    socket.join(socket.user._id.toString());
    console.log(`L'utilisateur ${socket.user.username} a rejoint la room ${socket.user._id.toString()}`);

    // Gérer la déconnexion
    socket.on('disconnect', () => {
        console.log(`L'utilisateur ${socket.user.username} s'est déconnecté de Socket.IO`);
        // Optionnel: quitter la room (automatique, mais peut être explicite si besoin)
        // socket.leave(socket.user._id.toString());
    });

    // Optionnel: Gérer l'envoi de messages via Socket.IO (si vous ne voulez plus utiliser HTTP POST)
    // socket.on('send_chat_message', async (data) => {
    //     // Ici, vous reproduiriez la logique de votre chatController.handleChatMessage
    //     // puis émettriez les messages à la room de l'utilisateur
    //     console.log(`Message reçu via socket de ${socket.user.username}:`, data.message);
    //     // const userId = socket.user._id;
    //     // ... traiter message, IA, DB ...
    //     // const userMessageSaved = ...
    //     // const aliceReplyContent = ...
    //     // const aliceMessageSaved = ...
    //     // io.to(userId.toString()).emit('new_message', { type: 'user', ...userMessageSaved.toObject() });
    //     // io.to(userId.toString()).emit('new_message', { type: 'alice', ...aliceMessageSaved.toObject() });
    // });
});

/**
 * Initialise la connexion à la base MongoDB puis lance le serveur HTTP.
 * En cas d'erreur, le processus est interrompu avec un code non nul.
 * @returns {Promise<void>} Une promesse résolue quand le serveur est prêt.
 */
async function startServer() {
    try {
        // Connexion à la base de données
        await connectDB();

        // Écoute sur le port configuré
        server.listen(port, () => {
            console.log(`Serveur backend d'Alice écoute sur http://localhost:${port}`);
            console.log(`Connecté via app.js et server.js.`);
        });

        // Sémantiquement, on sème l'utilisateur administrateur par défaut
        await seedAdminUser();

        // Attacher l'instance Socket.IO à l'application Express app pour accès dans les contrôleurs
        app.set('socketio', io); 

    } catch (error) {
        console.error('Impossible de démarrer le serveur:', error);
        process.exit(1);
    }
}

// Gérer les promesses non interceptées et les exceptions
process.on('unhandledRejection', (err, promise) => {
    console.error(`Erreur non gérée (Unhandled Rejection): ${err.message}`);
    // Fermer le serveur et quitter
    server.close(() => process.exit(1));
});

process.on('uncaughtException', (err) => {
    console.error(`Erreur non interceptée (Uncaught Exception): ${err.message}`);
    // Fermer le serveur et quitter
    server.close(() => process.exit(1));
});

// Démarrer le serveur
startServer();
