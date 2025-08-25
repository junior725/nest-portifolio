export const SessionProperty = {
  type: 'object',
  properties: {
    id: {
      type: 'number',
    },
    name: {
      type: 'string',
    },
    email: {
      type: 'string',
    },
    password: {
      type: 'string',
    },
    role: {
      type: 'string',
    },
    createdAt: {
      type: 'Date',
    },
    updatedAt: {
      type: 'Date',
    },
    iat: {
      type: 'number',
    },
    exp: {
      type: 'number',
    },
  },
};
