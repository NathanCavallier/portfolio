// backend/middleware/roleMiddleware.js

/**
 * Middleware pour vérifier si l'utilisateur a l'un des rôles requis.
 * @param {string[]} roles - Un tableau des rôles autorisés pour accéder à la route.
 */
export const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        // req.user devrait être défini par un middleware d'authentification précédent (comme `protect`)
        if (!req.user) {
            // Cela ne devrait pas arriver si `protect` est utilisé avant
            return res.status(401).json({ message: 'Non autorisé, utilisateur non trouvé dans la requête' });
        }

        if (!req.user.role) {
            // Si le rôle n'est pas défini pour une raison quelconque (ancien utilisateur, etc.)
            console.warn(`Utilisateur ${req.user.email} n'a pas de rôle défini.`);
            return res.status(403).json({ message: 'Accès interdit : rôle utilisateur non défini.' });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ // 403 Forbidden
                message: `Accès interdit. Votre rôle (${req.user.role}) n'est pas autorisé à accéder à cette ressource. Rôles requis : ${roles.join(', ')}.`
            });
        }
        next(); // L'utilisateur a le bon rôle, passer au prochain middleware/contrôleur
    };
};
