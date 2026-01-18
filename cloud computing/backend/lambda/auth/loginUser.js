/**
 * User Login Handler
 * Handles POST /auth/login
 */

const response = require("../utils/responseService");
const logger = require("../utils/logger");
const { getItem } = require("../services/dynamoService");

module.exports.loginUser = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");

    if (!body.email || !body.password) {
      return response.badRequest("Email and password are required");
    }

    const user = await getItem("USER", `USER#${body.email}`);

    if (!user) {
      return response.unauthorized("Invalid credentials");
    }

    // Demo password check (conceptual)
    if (user.passwordHash !== `HASHED_${body.password}`) {
      return response.unauthorized("Invalid credentials");
    }

    if (user.status !== "APPROVED") {
      return response.forbidden("User not approved by admin");
    }

    logger.info("User login successful", { email: body.email });

    return response.success("Login successful", {
      email: user.email,
      role: user.role,
      status: user.status,
    });
  } catch (error) {
    logger.error("Login failed", error);
    return response.serverError(error);
  }
};
