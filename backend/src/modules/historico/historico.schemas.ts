export const corpoSessaoSchema = {
  body: {
    type: 'object',
    required: ['treinoId', 'data'],
    additionalProperties: false,
    properties: {
      treinoId: { type: 'string', minLength: 1, maxLength: 50, pattern: '^[A-Za-z0-9_-]+$' },
      data: { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}$' },
    },
  },
} as const
