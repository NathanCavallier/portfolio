import express from 'express';
import request from 'supertest';
import authRoutes from '../routes/authRoutes.js';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

jest.mock('../models/User.js');
jest.mock('jsonwebtoken');
jest.mock('../middlewares/authMiddleware.js', () => ({
  protect: (req, res, next) => {
    req.user = { _id: '1', username: 'test', email: 'a@a.com' };
    next();
  }
}));

describe('auth routes', () => {
  const app = express();
  app.use(express.json());
  app.use('/api/auth', authRoutes);

  beforeEach(() => {
    jest.clearAllMocks();
    process.env.JWT_SECRET = 'secret';
  });

  test('POST /api/auth/register', async () => {
    User.findOne.mockResolvedValue(null);
    User.create.mockResolvedValue({ _id: '1', username: 'test', email: 'a@a.com' });
    jwt.sign.mockReturnValue('token');

    const res = await request(app)
      .post('/api/auth/register')
      .send({ username: 'test', email: 'a@a.com', password: 'pwd' });

    expect(res.status).toBe(201);
    expect(res.body).toEqual(expect.objectContaining({ token: 'token' }));
  });

  test('POST /api/auth/login', async () => {
    User.findOne.mockResolvedValue({
      _id: '1',
      username: 'test',
      email: 'a@a.com',
      matchPassword: jest.fn().mockResolvedValue(true)
    });
    jwt.sign.mockReturnValue('token');

    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'a@a.com', password: 'pwd' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual(expect.objectContaining({ token: 'token' }));
  });

  test('GET /api/auth/me', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', 'Bearer token');

    expect(res.status).toBe(200);
    expect(res.body).toEqual(expect.objectContaining({ username: 'test' }));
  });
});
