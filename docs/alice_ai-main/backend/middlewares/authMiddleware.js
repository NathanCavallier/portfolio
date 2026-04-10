import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const { verify } = jwt;

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password'); // Attache l'utilisateur à la requête, sans le mot de passe

            if (!req.user) {
                return res.status(401).json({ message: "Utilisateur non trouvé pour ce token." });
            }
            next();
        } catch (error) {
            console.error('Erreur d\'authentification:', error);
            res.status(401).json({ message: 'Non autorisé, token invalide' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Non autorisé, pas de token' });
    }
};

export { protect };