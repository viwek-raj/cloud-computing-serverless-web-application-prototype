/**
 * Admin authorization guard
 * Prevents non-admin users from accessing admin-only APIs
 */

const response = require("./responseService");

function requireAdmin(event) {
  // Role can be passed via headers or authorizer context
  const role =
    event.headers?.role ||
    event.headers?.Role ||
    event.headers?.["x-user-role"] ||
    event.requestContext?.authorizer?.role;

  if (role !== "ADMIN") {
    return response.forbidden("Admin privileges required");
  }

  return null; // Access granted
}

module.exports = { requireAdmin };
