import { getProjects } from '../modules/project/projectController.js';
import Project from '../modules/project/projectModel.js';

jest.mock('../modules/project/projectModel.js', () => ({
  __esModule: true,
  default: {
    countDocuments: jest.fn(),
    find: jest.fn().mockReturnThis(),
    sort: jest.fn().mockReturnThis(),
    skip: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    lean: jest.fn()
  }
}));

const ProjectModel = Project;

describe('getProjects controller', () => {
  beforeEach(()=> jest.clearAllMocks());

  test('applies status filter and name sort whitelist fallback', async () => {
    const req = { user: { _id: 'u1' }, query: { status: 'active,on_hold', sort: '-name', page: '3', limit: '15' } };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    ProjectModel.countDocuments.mockResolvedValue(0);
    ProjectModel.lean.mockResolvedValue([]);

    await getProjects(req, res);

    expect(ProjectModel.find).toHaveBeenCalled();
    expect(ProjectModel.sort).toHaveBeenCalledWith({ name: -1 });
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ meta: expect.objectContaining({ page: 3, limit: 15 }) }));
  });
});
