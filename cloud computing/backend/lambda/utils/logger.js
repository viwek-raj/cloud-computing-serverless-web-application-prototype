/**
 * Centralized logging utility for AWS Lambda
 * Logs are structured for CloudWatch analysis
 */

function log(level, message, context = {}) {
  const logEntry = {
    level,
    message,
    context,
    timestamp: new Date().toISOString()
  };

  console.log(JSON.stringify(logEntry));
}

module.exports = {
  info: (message, context) => log("INFO", message, context),
  warn: (message, context) => log("WARN", message, context),
  error: (message, context) => log("ERROR", message, context),
  debug: (message, context) => log("DEBUG", message, context)
};
