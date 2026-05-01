const { menuItems } = require("../data/menu");
const { ORDER_STATUSES } = require("../data/statusSimulator");

const menuById = new Map(menuItems.map((item) => [item.id, item]));
const phonePattern = /^\d{10}$/;

function buildError(message, details = []) {
  return { error: message, details };
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function validateOrderPayload(request, response, next) {
  const { customer, items } = request.body;
  const errors = [];

  if (!customer || typeof customer !== "object") {
    errors.push("customer is required");
  } else {
    if (!isNonEmptyString(customer.name)) {
      errors.push("customer.name is required");
    }

    if (!isNonEmptyString(customer.address)) {
      errors.push("customer.address is required");
    }

    if (!isNonEmptyString(customer.phone) || !phonePattern.test(customer.phone.trim())) {
      errors.push("customer.phone must be a 10-digit number");
    }
  }

  if (!Array.isArray(items) || items.length === 0) {
    errors.push("items must contain at least one item");
  } else {
    for (const [index, item] of items.entries()) {
      if (!item || typeof item !== "object") {
        errors.push(`items[${index}] must be an object`);
        continue;
      }

      if (!isNonEmptyString(item.id) || !menuById.has(item.id)) {
        errors.push(`items[${index}].id must match a menu item`);
      }

      if (!Number.isInteger(item.quantity) || item.quantity < 1) {
        errors.push(`items[${index}].quantity must be an integer greater than 0`);
      }
    }
  }

  if (errors.length > 0) {
    return response.status(400).json(buildError("Invalid order payload", errors));
  }

  next();
}

function validateStatusPayload(request, response, next) {
  const { status } = request.body;

  if (!ORDER_STATUSES.includes(status)) {
    return response
      .status(400)
      .json(buildError("Invalid order status", [`status must be one of: ${ORDER_STATUSES.join(", ")}`]));
  }

  next();
}

module.exports = { validateOrderPayload, validateStatusPayload };
