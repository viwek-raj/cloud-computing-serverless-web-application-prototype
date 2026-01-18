/**
 * Approve User Handler (Admin Only)
 * Handles POST /admin/users/{email}/approve
 */

const response = require("../utils/responseService");
const logger = require("../utils/logger");
const { requireAdmin } = require("../utils/adminGuard");
const { updateItem } = require("../services/dynamoService");

module.exports.approveUser = async (event) => {
  // Admin authorization
  const guard = requireAdmin(event);
  if (guard) return guard;

  try {
    const email = event.pathParameters?.email;
    if (!email) {
      return response.badRequest("User email is required");
    }

    const updatedUser = await updateItem(
      "USER",
      `USER#${email}`,
      {
        status: "APPROVED",
        approvedAt: new Date().toISOString(),
      }
    );

    logger.info("User approved by admin", { email });

    return response.success("User approved successfully", {
      email,
      status: updatedUser.status,
    });
  } catch (error) {
    logger.error("Approve user failed", error);
    return response.serverError(error);
  }
};
