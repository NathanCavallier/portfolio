import { Schema, model } from 'mongoose';

const TaskSchema = new Schema({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    isCompleted: { type: Boolean, default: false },
    dueDate: { type: Date },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    project: { type: Schema.Types.ObjectId, ref: 'Project' }, // Lien vers un projet
    tags: [{ type: String, trim: true }],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

TaskSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const Task = model('Task', TaskSchema);

// Indexes pour optimiser les requêtes de liste (user, filtres, tri)
TaskSchema.index({ user: 1, dueDate: 1 });
TaskSchema.index({ user: 1, isCompleted: 1, dueDate: 1 });
TaskSchema.index({ user: 1, priority: 1 });
TaskSchema.index({ user: 1, createdAt: -1 });
TaskSchema.index({ user: 1, tags: 1 });

export default Task;