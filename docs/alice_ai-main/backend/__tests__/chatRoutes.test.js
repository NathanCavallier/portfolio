import express from 'express';
import request from 'supertest';
import chatRoutes from '../routes/chatRoutes.js';
import ChatMessage from '../models/ChatMessage.js';
import { getLLMResponse } from '../services/aiService.js';

jest.mock('../models/ChatMessage.js');
jest.mock('../services/aiService.js');
jest.mock('../middlewares/authMiddleware.js', () => ({
  protect: (req, res, next) => {
    req.user = { _id: '1', username: 'test', role: 'user' };
    next();
  }
}));
jest.mock('../middlewares/roleMiddleware.js', () => ({
  authorizeRoles: () => (req, res, next) => next()
}));

describe('chat routes', () => {
  const app = express();
  app.use(express.json());
  app.set('socketio', { to: jest.fn().mockReturnThis(), emit: jest.fn() });
  app.use('/api/chat', chatRoutes);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('POST /api/chat', async () => {
    ChatMessage.create
      .mockResolvedValueOnce({ toObject: () => ({ _id: 'u1', sender: 'user', content: 'hello', timestamp: new Date(), user: '1' }) })
      .mockResolvedValueOnce({ toObject: () => ({ _id: 'a1', sender: 'alice', content: 'hi', timestamp: new Date(), user: '1' }) });
    ChatMessage.find.mockReturnValue({
      sort: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      lean: jest.fn().mockResolvedValue([])
    });
    getLLMResponse.mockResolvedValue('hi');

    const res = await request(app)
      .post('/api/chat')
      .send({ message: 'hello' });

    expect(res.status).toBe(201);
    expect(res.body).toEqual(expect.objectContaining({ message: expect.any(String) }));
  });

  test('GET /api/chat/history', async () => {
    const msg = { _id: 'm1', sender: 'user', content: 'hello', timestamp: new Date() };
    ChatMessage.find.mockReturnValue({
      sort: jest.fn().mockResolvedValue([msg])
    });

    const res = await request(app).get('/api/chat/history');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0]).toEqual(expect.objectContaining({ content: 'hello' }));
  });
});
