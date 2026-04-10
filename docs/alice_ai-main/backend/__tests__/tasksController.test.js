import { getTasks } from '../modules/tasks/taskController.js';
import Task from '../modules/tasks/taskModel.js';

jest.mock('../modules/tasks/taskModel.js', () => ({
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

const TaskModel = Task;

describe('getTasks controller', () => {
  beforeEach(()=> jest.clearAllMocks());

  test('applies status=incomplete and priority multi filter + sort', async () => {
  const req = { user: { _id: 'u1' }, query: { status: 'incomplete', priority: 'high,low', sort: '-priority', page: '1', limit: '5' } };
  const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    TaskModel.countDocuments.mockResolvedValue(0);
    TaskModel.lean.mockResolvedValue([]);

    await getTasks(req, res);

    expect(TaskModel.find).toHaveBeenCalled();
    expect(TaskModel.sort).toHaveBeenCalledWith({ priority: -1 });
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ meta: expect.objectContaining({ page: 1, limit: 5 }) }));
  });
});
