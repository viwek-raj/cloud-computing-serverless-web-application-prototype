/**
 * List Items Handler
 * Handles GET /items
 */

const { rateLimiter } = require("../middleware/rateLimiter");
const response = require("../utils/responseService");
const logger = require("../utils/logger");
const { queryByPK } = require("../services/dynamoService");

module.exports.listItems = async (event) => {
  // Apply rate limiting
  const limitResponse = await rateLimiter(event);
  if (limitResponse) return limitResponse;

  try {
    const items = await queryByPK("ITEM");

    logger.info("Items fetched successfully", {
      count: items.length,
    });

    return response.success("Items retrieved successfully", items);
  } catch (error) {
    logger.error("List items failed", error);
    return response.serverError(error);
  }
};
