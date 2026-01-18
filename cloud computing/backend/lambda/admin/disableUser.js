/**
 * Disable / Enable User Handler (Admin Only)
 * Handles POST /admin/users/{email}/status
 */

const response = require("../utils/responseService");
const logger = require("../utils/logger");
const { requireAdmin } = require("../utils/adminGuard");
const { updateItem } = require("../services/dynamoService");

module.exports.disableUser = async (event) => {
  // Admin authorization
  const guard = requireAdmin(event);
  if (guard) return guard;

  try {
    const email = event.pathParameters?.email;
    if (!email) {
      return response.badRequest("User email is required");
    }

    const body = JSON.parse(event.body || "{}");
    const action = body.action;

    if (!["DISABLED", "ACTIVE"].includes(action)) {
      return response.badRequest(
        "Invalid action. Use ACTIVE or DISABLED"
      );
    }

    const updatedUser = await updateItem(
      "USER",
      `USER#${email}`,
      {
        status: action,
        updatedAt: new Date().toISOString(),
      }
    );

    logger.info("User status updated by admin", {
      email,
      status: action,
    });

    return response.success("User status updated", {
      email,
      status: updatedUser.status,
    });
  } catch (error) {
    logger.error("Update user status failed", error);
    return response.serverError(error);
  }
};
