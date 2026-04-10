export interface ChatMessage {
    user: string; // MongoDB ObjectId as string
    sender: 'user' | 'alice';
    content: string;
    timestamp: Date;
}