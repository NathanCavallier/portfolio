import { Schema, model } from 'mongoose';


// Modèle pour les préférences utilisateur
const UserPreferenceSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    // Préférences explicites
    preferredName: { type: String }, // Comment Alice doit vous appeler
    theme: { type: String, enum: ['light', 'dark', 'system'], default: 'system' },
    avatarStyleAlice: { type: String }, // Si l'utilisateur choisit un style pour Alice
    preferredUnits: { // Exemple : météo, distances
        temperature: { type: String, enum: ['celsius', 'fahrenheit'], default: 'celsius' },
    },
    // Habitudes et informations déduites (plus complexe)
    commonTopics: [{ topic: String, frequency: Number }], // Sujets souvent abordés
    activeProjects: [{
        projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
        lastAccessed: { type: Date }
    }],
    usualWorkHours: { start: String, end: String }, // Ex: "09:00", "17:00"
    // ... autres préférences liées à des modules spécifiques (ex: sources d'actualités préférées)
    // ... informations sur l'humeur fréquente, objectifs principaux
    lastInteractionContext: { // Pour reprendre une conversation
        topic: String,
        relatedEntities: [String], // ID d'une tâche, note, etc.
    },
    updatedAt: { type: Date, default: Date.now },
});

UserPreferenceSchema.pre('save', function(next) { 
    this.updatedAt = Date.now(); next();
});

const UserPreference = model('UserPreference', UserPreferenceSchema);

export default UserPreference;
