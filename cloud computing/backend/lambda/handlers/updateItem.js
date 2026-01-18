/**
 * Update Item Handler
 * Handles PUT /items/{id}
 */

const { rateLimiter } = require("../middleware/rateLimiter");
const response = require("../utils/responseService");
const logger = require("../utils/logger");
const {
  validateItemPayload,
} = require("../services/validationService");
const { updateItem } = require("../services/dynamoService");

module.exports.updateItem = async (event) => {
  // Apply rate limiting
  const limitResponse = await rateLimiter(event);
  if (limitResponse) return limitResponse;

  try {
    const itemId = event.pathParameters?.id;
    if (!itemId) {
      return response.badRequest("Item ID is required");
    }

    const body = JSON.parse(event.body || "{}");

    // Validate updated payload
    const validation = validateItemPayload(body);
    if (!validation.valid) {
      logger.warn("Update validation failed", validation.errors);
      return response.badRequest(validation.errors.join(", "));
    }

    const updates = {
      name: body.name,
      price: Number(body.price),
      updatedAt: new Date().toISOString(),
    };

    const updatedItem = await updateItem("ITEM", itemId, updates);

    logger.info("Item updated successfully", updatedItem);

    return response.success("Item updated successfully", updatedItem);
  } catch (error) {
    logger.error("Update item failed", error);
    return response.serverError(error);
  }
};
