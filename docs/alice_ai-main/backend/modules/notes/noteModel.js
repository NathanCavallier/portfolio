import { Schema, model } from 'mongoose';

const NoteSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, trim: true },
    content: { type: String, required: true },
    type: { type: String, enum: ['text', 'idea', 'sketch', 'voice_memo_ref'], default: 'text' }, // 'sketch' et 'voice_memo_ref' seraient des références à des fichiers
    tags: [{ type: String, trim: true }],
    isPinned: { type: Boolean, default: false },
    project: { type: Schema.Types.ObjectId, ref: 'Project' },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

NoteSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const Note = model('Note', NoteSchema);

// Indexes pour optimiser les recherches (pagination, tri, filtres)
// Requêtes fréquentes: par user + updatedAt (dashboard & listing), recherche par tags
NoteSchema.index({ user: 1, updatedAt: -1 });
NoteSchema.index({ user: 1, createdAt: -1 });
NoteSchema.index({ user: 1, tags: 1 });
NoteSchema.index({ user: 1, isPinned: -1, updatedAt: -1 });

export { Note };