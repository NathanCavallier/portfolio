import { registerUser, loginUser, getMe } from '../controllers/authController.js';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

jest.mock('../models/User.js');
jest.mock('jsonwebtoken');

describe('authController', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.JWT_SECRET = 'secret';
  });

  test('registerUser creates a new user', async () => {
    const req = { body: { username: 'test', email: 'a@a.com', password: 'pwd' } };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const mockUser = { _id: '1', username: 'test', email: 'a@a.com' };
    User.findOne.mockResolvedValue(null);
    User.create.mockResolvedValue(mockUser);
    jwt.sign.mockReturnValue('token');

    await registerUser(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ token: 'token' }));
  });

  test('loginUser authenticates a user', async () => {
    const req = { body: { email: 'a@a.com', password: 'pwd' } };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const mockUser = { _id: '1', username: 'test', email: 'a@a.com', matchPassword: jest.fn().mockResolvedValue(true) };
    User.findOne.mockResolvedValue(mockUser);
    jwt.sign.mockReturnValue('token');

    await loginUser(req, res);

    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ token: 'token' }));
  });

  test('getMe returns user info', async () => {
    const req = { user: { _id: '1', username: 'test', email: 'a@a.com', createdAt: 'now' } };
    const res = { json: jest.fn() };

    await getMe(req, res);

    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ username: 'test' }));
  });
});
