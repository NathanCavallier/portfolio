// backend/config/seedAdmin.js
import User from '../models/User.js'; // Assurez-vous que le chemin vers votre modèle User est correct

const seedAdminUser = async () => {
    const adminEmail = process.env.DEFAULT_ADMIN_EMAIL;
    const adminUsername = process.env.DEFAULT_ADMIN_USERNAME;
    const adminPassword = process.env.DEFAULT_ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword || !adminUsername) {
        console.warn('Les informations de l\'administrateur par défaut ne sont pas configurées dans .env. Aucun administrateur par défaut ne sera créé.');
        return;
    }

    try {
        const adminExists = await User.findOne({ email: adminEmail });

        if (adminExists) {
            console.log('L\'utilisateur administrateur par défaut existe déjà.');
            return;
        }

        await User.create({
            username: adminUsername,
            email: adminEmail,
            password: adminPassword, // Le mot de passe sera haché par le hook pre-save du modèle User
            role: 'admin' // Assurez-vous que votre modèle User gère les rôles
        });
        console.log('Utilisateur administrateur par défaut créé avec succès.');
        console.log(`Email Admin: ${adminEmail}`);
        console.log(`Mot de passe Admin: (celui que vous avez mis dans .env)`);

    } catch (error) {
        console.error('Erreur lors de la création de l\'administrateur par défaut:', error.message);
    }
};

export default seedAdminUser;