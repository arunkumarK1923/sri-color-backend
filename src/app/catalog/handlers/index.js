const catalogServices = require("../services/catalogServices");

function getCatalogHandler() {
  const getCatalog = catalogServices.getCatalogService();

  return async (request, reply) => {
    const response = await getCatalog();
    return reply.code(200).send(response);
  };
}

module.exports = {
  getCatalogHandler
};
