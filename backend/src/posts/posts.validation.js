const NAME_MAX_LENGTH = 255;

export function validatePostInput(body) {
  const errors = [];
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const description = typeof body?.description === 'string' ? body.description.trim() : '';

  if (!name) errors.push('El nombre es obligatorio');
  else if (name.length > NAME_MAX_LENGTH) errors.push(`El nombre no puede superar ${NAME_MAX_LENGTH} caracteres`);
  if (!description) errors.push('La descripción es obligatoria');

  return { errors, value: { name, description } };
}

export function parseId(raw) {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 && id <= 2147483647 ? id : null;
}
