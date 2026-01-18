/**
 * User Registration Handler
 * Handles POST /auth/register
 */

const response = require("../utils/responseService");
const logger = require("../utils/logger");
const {
  validateUserRegistration,
} = require("../services/validationService");
const { putItem } = require("../services/dynamoService");

module.exports.registerUser = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");

    // Validate registration payload
    const validation = validateUserRegistration(body);
    if (!validation.valid) {
      logger.warn("User registration validation failed", validation.errors);
      return response.badRequest(validation.errors.join(", "));
    }

    const user = {
      pk: "USER",
      sk: `USER#${body.email}`,
      email: body.email,
      passwordHash: `HASHED_${body.password}`, // demo only
      role: "USER",
      status: "PENDING",
      createdAt: new Date().toISOString(),
    };

    await putItem(user);

    logger.info("User registered successfully", {
      email: body.email,
    });

    return response.created(
      "User registered successfully. Await admin approval.",
      { email: body.email }
    );
  } catch (error) {
    logger.error("User registration failed", error);
    return response.serverError(error);
  }
};
