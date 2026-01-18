/**
 * Rate limiting middleware
 * Invoked before request handlers
 */

const { checkRateLimit } = require("../services/rateLimitService");
const response = require("../utils/responseService");
const logger = require("../utils/logger");

async function rateLimiter(event) {
  try {
    const result = await checkRateLimit(event);

    if (result.limited) {
      logger.warn("Rate limit exceeded", {
        client: event.requestContext?.identity?.sourceIp,
      });

      return response.buildResponse(
        429,
        "Too many requests. Please try again later.",
        null,
        {
          limit: result.limit,
          remaining: 0,
        }
      );
    }

    return null; // Allow request to proceed
  } catch (error) {
    // Fail-open strategy: do not block traffic if limiter fails
    logger.error("Rate limiter error", error);
    return null;
  }
}

module.exports = {
  rateLimiter,
};
