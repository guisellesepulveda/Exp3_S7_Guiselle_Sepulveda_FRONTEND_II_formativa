export const money = (n) => `US$ ${n.toLocaleString('en-US')}`;
export const dateTime = (s) =>
  new Date(s).toLocaleString('es-CL', { dateStyle: 'medium', timeStyle: 'short' });
export const date = (s) =>
  new Date(`${s}T00:00`).toLocaleDateString('es-CL', { dateStyle: 'medium' });
