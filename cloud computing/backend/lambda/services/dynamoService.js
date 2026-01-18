// backend/lambda/services/dynamoService.js

const AWS = require("aws-sdk");
const logger = require("../utils/logger");

const dynamoDB = new AWS.DynamoDB.DocumentClient({
  region: process.env.AWS_REGION || "us-east-1",
});

const TABLE_NAME = process.env.TABLE_NAME || "ServerlessAppTable";

/**
 * Create a new item
 */
async function putItem(item) {
  const params = {
    TableName: TABLE_NAME,
    Item: item,
  };

  try {
    logger.info("Putting item into DynamoDB", params);
    await dynamoDB.put(params).promise();
    return item;
  } catch (error) {
    logger.error("Error putting item", error);
    throw error;
  }
}

/**
 * Get item by primary key
 */
async function getItem(pk, sk) {
  const params = {
    TableName: TABLE_NAME,
    Key: {
      pk,
      sk,
    },
  };

  try {
    logger.info("Getting item from DynamoDB", params);
    const result = await dynamoDB.get(params).promise();
    return result.Item;
  } catch (error) {
    logger.error("Error getting item", error);
    throw error;
  }
}

/**
 * Update item attributes
 */
async function updateItem(pk, sk, updates) {
  let updateExpression = "set ";
  const ExpressionAttributeNames = {};
  const ExpressionAttributeValues = {};

  Object.keys(updates).forEach((key, index) => {
    updateExpression += `#${key} = :${key}`;
    if (index < Object.keys(updates).length - 1) {
      updateExpression += ", ";
    }
    ExpressionAttributeNames[`#${key}`] = key;
    ExpressionAttributeValues[`:${key}`] = updates[key];
  });

  const params = {
    TableName: TABLE_NAME,
    Key: { pk, sk },
    UpdateExpression: updateExpression,
    ExpressionAttributeNames,
    ExpressionAttributeValues,
    ReturnValues: "ALL_NEW",
  };

  try {
    logger.info("Updating item", params);
    const result = await dynamoDB.update(params).promise();
    return result.Attributes;
  } catch (error) {
    logger.error("Error updating item", error);
    throw error;
  }
}

/**
 * Delete an item
 */
async function deleteItem(pk, sk) {
  const params = {
    TableName: TABLE_NAME,
    Key: { pk, sk },
  };

  try {
    logger.info("Deleting item", params);
    await dynamoDB.delete(params).promise();
    return true;
  } catch (error) {
    logger.error("Error deleting item", error);
    throw error;
  }
}

/**
 * Query items by partition key
 */
async function queryByPK(pk) {
  const params = {
    TableName: TABLE_NAME,
    KeyConditionExpression: "pk = :pk",
    ExpressionAttributeValues: {
      ":pk": pk,
    },
  };

  try {
    logger.info("Querying items by PK", params);
    const result = await dynamoDB.query(params).promise();
    return result.Items;
  } catch (error) {
    logger.error("Error querying items", error);
    throw error;
  }
}

module.exports = {
  putItem,
  getItem,
  updateItem,
  deleteItem,
  queryByPK,
};
