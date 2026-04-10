import { Note } from '../modules/notes/noteModel.js';
import Task from '../modules/tasks/taskModel.js';
import Project from '../modules/project/projectModel.js';

// On mock les méthodes collection pour vérifier syncIndexes est appelable et que getIndexes serait utilisé

describe('indexes presence definition (structure)', () => {
  test('Note schema indexes définis', () => {
    const indexes = Note.schema.indexes();
    const keys = indexes.map(i => Object.keys(i[0]).join(','));
    expect(keys).toEqual(expect.arrayContaining([
      'user,updatedAt',
      'user,createdAt',
      'user,tags',
      'user,isPinned,updatedAt'
    ]));
  });

  test('Task schema indexes définis', () => {
    const indexes = Task.schema.indexes();
    const keys = indexes.map(i => Object.keys(i[0]).join(','));
    expect(keys).toEqual(expect.arrayContaining([
      'user,dueDate',
      'user,isCompleted,dueDate',
      'user,priority',
      'user,createdAt',
      'user,tags'
    ]));
  });

  test('Project schema indexes définis', () => {
    const indexes = Project.schema.indexes();
    const keys = indexes.map(i => Object.keys(i[0]).join(','));
    expect(keys).toEqual(expect.arrayContaining([
      'user,updatedAt',
      'user,status',
      'user,createdAt'
    ]));
  });
});
