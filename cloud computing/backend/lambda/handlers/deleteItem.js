/**
 * Delete Item Handler
 * Handles DELETE /items/{id}
 */

const { rateLimiter } = require("../middleware/rateLimiter");
const response = require("../utils/responseService");
const logger = require("../utils/logger");
const { deleteItem } = require("../services/dynamoService");

module.exports.deleteItem = async (event) => {
  // Apply rate limiting
  const limitResponse = await rateLimiter(event);
  if (limitResponse) return limitResponse;

  try {
    const itemId = event.pathParameters?.id;
    if (!itemId) {
      return response.badRequest("Item ID is required");
    }

    await deleteItem("ITEM", itemId);

    logger.info("Item deleted successfully", { itemId });

    return response.success("Item deleted successfully");
  } catch (error) {
    logger.error("Delete item failed", error);
    return response.serverError(error);
  }
};
