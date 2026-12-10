import { sendError } from '../utils/api-response.js';

export function errorHandler(err, _req, res, _next) {
  const status = Number(err.statusCode || err.status || 500);

  if (process.env.NODE_ENV !== 'production') {
    console.error(err);
  }

  const message =
    status >= 500 && process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message || 'Something went wrong';

  return sendError(res, {
    statusCode: status,
    message
  });
}