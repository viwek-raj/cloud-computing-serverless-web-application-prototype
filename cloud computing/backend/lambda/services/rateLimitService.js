/**
 * Rate limiting service using DynamoDB
 * Implements fixed-window rate limiting per client
 */

const AWS = require("aws-sdk");
const logger = require("../utils/logger");

const dynamoDB = new AWS.DynamoDB.DocumentClient({
  region: process.env.AWS_REGION || "us-east-1",
});

const RATE_LIMIT_TABLE =
  process.env.RATE_LIMIT_TABLE || "RateLimitTable";

const WINDOW_SIZE_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS = 20;

/**
 * Determine client identifier (IP-based)
 */
function getClientId(event) {
  return (
    event.headers?.["x-forwarded-for"] ||
    event.requestContext?.identity?.sourceIp ||
    "UNKNOWN_CLIENT"
  );
}

/**
 * Compute window key
 */
function getWindowKey(timestamp) {
  return Math.floor(timestamp / WINDOW_SIZE_MS);
}

/**
 * Increment request counter in DynamoDB
 */
async function incrementCounter(clientId) {
  const now = Date.now();
  const windowKey = getWindowKey(now);

  const pk = `RATE#${clientId}`;
  const sk = `WINDOW#${windowKey}`;

  const params = {
    TableName: RATE_LIMIT_TABLE,
    Key: { pk, sk },
    UpdateExpression: "ADD #count :inc SET expiresAt = :ttl",
    ExpressionAttributeNames: {
      "#count": "count",
    },
    ExpressionAttributeValues: {
      ":inc": 1,
      ":ttl": Math.floor((now + WINDOW_SIZE_MS) / 1000),
    },
    ReturnValues: "UPDATED_NEW",
  };

  try {
    logger.debug("Incrementing rate limit counter", params);
    const result = await dynamoDB.update(params).promise();
    return result.Attributes.count;
  } catch (error) {
    logger.error("Rate limit update failed", error);
    throw error;
  }
}

/**
 * Check if request exceeds rate limit
 */
async function checkRateLimit(event) {
  const clientId = getClientId(event);
  const count = await incrementCounter(clientId);

  return {
    limited: count > MAX_REQUESTS,
    remaining: Math.max(0, MAX_REQUESTS - count),
    limit: MAX_REQUESTS,
  };
}

module.exports = {
  checkRateLimit,
};
