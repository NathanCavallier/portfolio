// Définition des schémas réutilisables OpenAPI
export const componentsSchemas = {
  User: {
    type: 'object',
    properties: {
      _id: { type: 'string', description: 'ID utilisateur' },
      username: { type: 'string' },
      email: { type: 'string', format: 'email' },
      role: { type: 'string', enum: ['user', 'admin'] },
      createdAt: { type: 'string', format: 'date-time' }
    }
  },
  Note: {
    type: 'object',
    properties: {
      _id: { type: 'string' },
      user: { type: 'string' },
      title: { type: 'string' },
      content: { type: 'string' },
      type: { type: 'string', enum: ['text', 'idea', 'sketch', 'voice_memo_ref'] },
      tags: { type: 'array', items: { type: 'string' } },
      isPinned: { type: 'boolean' },
      project: { type: 'string', nullable: true },
      createdAt: { type: 'string', format: 'date-time' },
      updatedAt: { type: 'string', format: 'date-time' }
    }
  },
  Task: {
    type: 'object',
    properties: {
      _id: { type: 'string' },
      user: { type: 'string' },
      title: { type: 'string' },
      description: { type: 'string' },
      isCompleted: { type: 'boolean' },
      dueDate: { type: 'string', format: 'date-time', nullable: true },
      priority: { type: 'string', enum: ['low', 'medium', 'high'] },
      project: { type: 'string', nullable: true },
      tags: { type: 'array', items: { type: 'string' } },
      createdAt: { type: 'string', format: 'date-time' },
      updatedAt: { type: 'string', format: 'date-time' }
    }
  },
  Project: {
    type: 'object',
    properties: {
      _id: { type: 'string' },
      user: { type: 'string' },
      name: { type: 'string' },
      description: { type: 'string' },
      status: { type: 'string', enum: ['active', 'on_hold', 'completed'] },
      createdAt: { type: 'string', format: 'date-time' },
      updatedAt: { type: 'string', format: 'date-time' }
    }
  },
  AuthLoginResponse: {
    type: 'object',
    properties: {
      _id: { type: 'string' },
      username: { type: 'string' },
      email: { type: 'string', format: 'email' },
      token: { type: 'string' }
    }
  },
  ErrorResponse: {
    type: 'object',
    properties: {
      message: { type: 'string', example: 'Erreur lors de la création de la note' },
      statusCode: { type: 'integer', nullable: true, example: 400 },
      error: { type: 'string', nullable: true, description: 'Détail technique optionnel' }
    },
    required: ['message']
  },
  BasicMessage: {
    type: 'object',
    properties: {
      message: { type: 'string' }
    }
  },
  ListMetadata: {
    type: 'object',
    properties: {
      page: { type: 'integer', example: 1 },
      limit: { type: 'integer', example: 20 },
      total: { type: 'integer', example: 57 },
      hasNext: { type: 'boolean', example: true }
    }
  },
  // Schéma générique de pagination
  Paginated: {
    type: 'object',
    description: 'Réponse paginée générique: data = tableau de ressources quelconques',
    properties: {
      data: { type: 'array', items: { anyOf: [{ type: 'object' }] } },
      meta: { $ref: '#/components/schemas/ListMetadata' }
    }
  },
  NoteList: {
    allOf: [
      { $ref: '#/components/schemas/Paginated' },
      { type: 'object', properties: { data: { type: 'array', items: { $ref: '#/components/schemas/Note' } } } }
    ]
  },
  TaskList: {
    allOf: [
      { $ref: '#/components/schemas/Paginated' },
      { type: 'object', properties: { data: { type: 'array', items: { $ref: '#/components/schemas/Task' } } } }
    ]
  },
  ProjectList: {
    allOf: [
      { $ref: '#/components/schemas/Paginated' },
      { type: 'object', properties: { data: { type: 'array', items: { $ref: '#/components/schemas/Project' } } } }
    ]
  },
  ChatMessage: {
    type: 'object',
    properties: {
      _id: { type: 'string' },
      user: { type: 'string' },
      sender: { type: 'string', enum: ['user', 'alice'] },
      content: { type: 'string' },
      timestamp: { type: 'string', format: 'date-time' }
    }
  },
  ChatMessageList: {
    allOf: [
      { $ref: '#/components/schemas/Paginated' },
      { type: 'object', properties: { data: { type: 'array', items: { $ref: '#/components/schemas/ChatMessage' } } } }
    ]
  }
};

// Paramètres réutilisables
export const reusableParameters = {
  PageParam: {
    name: 'page',
    in: 'query',
    schema: { type: 'integer', minimum: 1 },
    required: false,
    description: 'Numéro de page (>=1)'
  },
  LimitParam: {
    name: 'limit',
    in: 'query',
    schema: { type: 'integer', minimum: 1, maximum: 100 },
    required: false,
    description: 'Taille de page (1-100)'
  },
  SearchParam: {
    name: 'search',
    in: 'query',
    schema: { type: 'string' },
    required: false,
    description: 'Filtre texte partiel'
  },
  TagsParam: {
    name: 'tags',
    in: 'query',
    schema: { type: 'string' },
    required: false,
    description: 'Tags séparés par virgules'
  },
  SortParamNotes: {
    name: 'sort',
    in: 'query',
    schema: { type: 'string', enum: ['createdAt', '-createdAt', 'updatedAt', '-updatedAt', 'title', '-title'] },
    required: false,
    description: 'Tri (préfixer par - pour descendant)'
  },
  SortParamProjects: {
    name: 'sort',
    in: 'query',
    schema: { type: 'string', enum: ['createdAt', '-createdAt', 'updatedAt', '-updatedAt', 'name', '-name'] },
    required: false,
    description: 'Tri projets'
  },
  SortParamTasks: {
    name: 'sort',
    in: 'query',
    schema: { type: 'string', enum: ['dueDate','-dueDate','createdAt','-createdAt','priority','-priority','title','-title'] },
    required: false,
    description: 'Tri tâches'
  }
};

export const registerComponentsSchemas = (swaggerDefinition) => {
  swaggerDefinition.components = swaggerDefinition.components || {};
  swaggerDefinition.components.schemas = {
    ...(swaggerDefinition.components.schemas || {}),
    ...componentsSchemas
  };
  swaggerDefinition.components.parameters = {
    ...(swaggerDefinition.components.parameters || {}),
    ...reusableParameters
  };
  return swaggerDefinition;
};
