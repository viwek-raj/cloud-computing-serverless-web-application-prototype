/**
 * Standardized response builder for AWS Lambda + API Gateway
 */

function buildResponse(statusCode, message, data = null, meta = {}) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type,Authorization",
      "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS"
    },
    body: JSON.stringify({
      success: statusCode < 400,
      message,
      data,
      meta,
      timestamp: new Date().toISOString()
    })
  };
}

module.exports = {
  success: (message, data, meta) => buildResponse(200, message, data, meta),
  created: (message, data) => buildResponse(201, message, data),
  badRequest: (message) => buildResponse(400, message),
  unauthorized: (message) => buildResponse(401, message),
  forbidden: (message) => buildResponse(403, message),
  notFound: (message) => buildResponse(404, message),
  serverError: (error) =>
    buildResponse(500, "Internal Server Error", {
      error: error?.message || "Unknown error"
    })
};
