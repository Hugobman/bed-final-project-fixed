import * as Sentry from "@sentry/node";

export function errorHandler(err, req, res, next) {
  console.error(err);
  Sentry.captureException(err);

  res.status(err.statusCode || 500).json({
    message:
      err.message ||
      "An error occurred on the server, please double-check your request!",
  });
}
