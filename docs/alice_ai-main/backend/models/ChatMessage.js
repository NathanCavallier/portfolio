import { Schema, model } from 'mongoose';

const ChatMessageSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    sender: {
        type: String, // 'user' ou 'alice'
        enum: ['user', 'alice'],
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
});

const ChatMessage = model('ChatMessage', ChatMessageSchema);

export default ChatMessage;