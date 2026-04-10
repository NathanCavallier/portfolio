import User from '../models/User.js';
import jwt from 'jsonwebtoken';
const { sign } = jwt;

// @desc    Enregistrer un nouvel utilisateur
// @route   POST /api/auth/register
// @access  Public
/**
 * Inscription d'un nouvel utilisateur.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @returns {Promise<void>}
 */
const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const userExists = await User.findOne({ $or: [{ email }, { username }] });
        if (userExists) {
            return res.status(400).json({ message: 'Cet utilisateur ou email existe déjà.' });
        }

        const user = await User.create({
            username,
            email,
            password, // Le mot de passe sera haché par le hook pre-save du modèle
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                username: user.username,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Données utilisateur invalides.' });
        }
    } catch (error) {
        console.error("Erreur d'enregistrement:", error);
        res.status(500).json({ message: `Erreur serveur: ${error.message}` });
    }
};

// @desc    Authentifier un utilisateur & obtenir un token
// @route   POST /api/auth/login
// @access  Public
/**
 * Authentifie l'utilisateur et renvoie un jeton JWT.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @returns {Promise<void>}
 */
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                username: user.username,
                email: user.email,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Email ou mot de passe invalide.' });
        }
    } catch (error) {
        console.error("Erreur de connexion:", error);
        res.status(500).json({ message: `Erreur serveur: ${error.message}` });
    }
};

// @desc    Obtenir les informations de l'utilisateur connecté
// @route   GET /api/auth/me
// @access  Private
/**
 * Retourne les informations de l'utilisateur connecté.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @returns {Promise<void>}
 */
const getMe = async (req, res) => {
    // req.user est défini par le middleware protect
    if (req.user) {
        res.json({
            _id: req.user._id,
            username: req.user.username,
            email: req.user.email,
            createdAt: req.user.createdAt,
        });
    } else {
        res.status(404).json({ message: "Utilisateur non trouvé" });
    }
};


// Fonction pour générer un JWT
/**
 * Génère un JWT pour l'identifiant fourni.
 * @param {string} id Identifiant utilisateur
 * @returns {string} Jeton signé
 */
const generateToken = (id) => {
    return sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d', // Le token expire dans 30 jours
    });
};

export {
    registerUser,
    loginUser,
    getMe,
};