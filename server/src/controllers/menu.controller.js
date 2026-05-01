const { menuItems } = require("../data/menu");

function getMenu(_request, response) {
  response.json({ menu: menuItems });
}

module.exports = { getMenu };
