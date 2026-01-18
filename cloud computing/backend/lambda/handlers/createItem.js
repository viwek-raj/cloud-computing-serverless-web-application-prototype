/**
 * Create Item Handler
 * Handles POST /items
 */

const { rateLimiter } = require("../middleware/rateLimiter");
const response = require("../utils/responseService");
const logger = require("../utils/logger");
const {
  validateItemPayload,
} = require("../services/validationService");
const { putItem } = require("../services/dynamoService");

module.exports.createItem = async (event) => {
  // Apply rate limiting
  const limitResponse = await rateLimiter(event);
  if (limitResponse) return limitResponse;

  try {
    const body = JSON.parse(event.body || "{}");

    // Validate request payload
    const validation = validateItemPayload(body);
    if (!validation.valid) {
      logger.warn("Item validation failed", validation.errors);
      return response.badRequest(validation.errors.join(", "));
    }

    const item = {
      pk: "ITEM",
      sk: `ITEM#${Date.now()}`,
      name: body.name,
      price: Number(body.price),
      createdAt: new Date().toISOString(),
    };

    // Persist item
    await putItem(item);

    logger.info("Item created successfully", item);

    return response.created("Item created successfully", item);
  } catch (error) {
    logger.error("Create item failed", error);
    return response.serverError(error);
  }
};
