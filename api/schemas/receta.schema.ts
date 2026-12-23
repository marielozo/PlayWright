export const recetaSchema = {
  'type': 'object',
  'properties': {
    'userId': {
      'type': 'number'
    },
    'id': {
      'type': 'number'
    },
    'title': {
      'type': 'string'
    }
  },
  'required': [
    'id'
  ]
};