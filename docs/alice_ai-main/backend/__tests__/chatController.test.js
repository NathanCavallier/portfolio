import { handleChatMessage } from '../controllers/chatController.js';
import ChatMessage from '../models/ChatMessage.js';
import { getLLMResponse } from '../services/aiService.js';

jest.mock('../models/ChatMessage.js');
jest.mock('../services/aiService.js');

describe('chatController', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('handleChatMessage stores messages and returns response', async () => {
    const ioMock = { to: jest.fn().mockReturnThis(), emit: jest.fn() };
    const req = {
      body: { message: 'hello' },
      user: { _id: '1' },
      app: { get: () => ioMock }
    };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    ChatMessage.create
      .mockResolvedValueOnce({ toObject: () => ({ _id: 'u1', sender: 'user', content: 'hello', timestamp: new Date(), user: '1' }) })
      .mockResolvedValueOnce({ toObject: () => ({ _id: 'a1', sender: 'alice', content: 'hi', timestamp: new Date(), user: '1' }) });
    ChatMessage.find.mockReturnValue({
      sort: jest.fn().mockReturnThis(),
      limit: jest.fn().mockReturnThis(),
      lean: jest.fn().mockResolvedValue([])
    });
    getLLMResponse.mockResolvedValue('hi');

    await handleChatMessage(req, res);

    expect(ChatMessage.create).toHaveBeenCalledTimes(2);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: expect.any(String) }));
    expect(ioMock.to).toHaveBeenCalled();
    expect(ioMock.emit).toHaveBeenCalled();
  });
});
