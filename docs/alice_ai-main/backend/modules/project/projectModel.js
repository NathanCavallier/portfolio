import { Schema, model } from 'mongoose';

const ProjectSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    status: { type: String, enum: ['active', 'on_hold', 'completed'], default: 'active' },
    // Les tâches et notes peuvent être liées via leur propre champ 'project'
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

ProjectSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const Project = model('Project', ProjectSchema);

// Indexes pour améliorer performances des filtres/tri par utilisateur
ProjectSchema.index({ user: 1, updatedAt: -1 });
ProjectSchema.index({ user: 1, status: 1 });
ProjectSchema.index({ user: 1, createdAt: -1 });

export default Project;