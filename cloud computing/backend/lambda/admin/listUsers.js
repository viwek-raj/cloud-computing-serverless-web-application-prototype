/**
 * List Users Handler (Admin Only)
 * Handles GET /admin/users
 */

const response = require("../utils/responseService");
const logger = require("../utils/logger");
const { requireAdmin } = require("../utils/adminGuard");
const { queryByPK } = require("../services/dynamoService");

module.exports.listUsers = async (event) => {
  // Admin authorization
  const guard = requireAdmin(event);
  if (guard) return guard;

  try {
    const users = await queryByPK("USER");

    logger.info("Users fetched by admin", {
      count: users.length,
    });

    return response.success("Users retrieved successfully", users);
  } catch (error) {
    logger.error("List users failed", error);
    return response.serverError(error);
  }
};
