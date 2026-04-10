import { getNotes } from '../modules/notes/noteController.js';
import { Note } from '../modules/notes/noteModel.js';

jest.mock('../modules/notes/noteModel.js', () => ({
  Note: {
    countDocuments: jest.fn(),
    find: jest.fn().mockReturnThis(),
    sort: jest.fn().mockReturnThis(),
    skip: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    lean: jest.fn()
  }
}));

describe('getNotes controller', () => {
  beforeEach(()=>{
    jest.clearAllMocks();
  });

  test('apply search, tags and sort whitelist', async () => {
    const req = {
      user: { _id: 'u1' },
      query: { search: 'idea', tags: 'tag1,tag2', sort: '-title', page: '2', limit: '10' }
    };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    Note.countDocuments.mockResolvedValue(0);
    Note.lean.mockResolvedValue([]);

    await getNotes(req, res);

    expect(Note.find).toHaveBeenCalled();
    // Sort should be called with title -1 because '-title' allowed
    expect(Note.sort).toHaveBeenCalledWith({ title: -1 });
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ meta: expect.objectContaining({ page: 2, limit: 10 }) }));
  });
});
