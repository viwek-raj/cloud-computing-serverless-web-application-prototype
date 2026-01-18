/**
 * Lambda entry point
 * Routes API Gateway requests to appropriate handlers
 */

const { createItem } = require("./handlers/createItem");
const { updateItem } = require("./handlers/updateItem");
const { deleteItem } = require("./handlers/deleteItem");
const { listItems } = require("./handlers/listItems");

const { registerUser } = require("./auth/registerUser");
const { loginUser } = require("./auth/loginUser");

const { approveUser } = require("./admin/approveUser");
const { disableUser } = require("./admin/disableUser");
const { listUsers } = require("./admin/listUsers");

exports.handler = async (event) => {
  const routeKey = `${event.httpMethod} ${event.resource}`;

  switch (routeKey) {
    // Item APIs
    case "POST /items":
      return createItem(event);

    case "PUT /items/{id}":
      return updateItem(event);

    case "DELETE /items/{id}":
      return deleteItem(event);

    case "GET /items":
      return listItems(event);

    // Auth APIs
    case "POST /auth/register":
      return registerUser(event);

    case "POST /auth/login":
      return loginUser(event);

    // Admin APIs
    case "POST /admin/users/{email}/approve":
      return approveUser(event);

    case "POST /admin/users/{email}/status":
      return disableUser(event);

    case "GET /admin/users":
      return listUsers(event);

    default:
      return {
        statusCode: 404,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({
          message: "Route not found",
        }),
      };
  }
};
