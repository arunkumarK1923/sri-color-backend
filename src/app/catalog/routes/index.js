const schemas = require("../schemas");
const handlers = require("../handlers");

module.exports = async fastify => {
  // GET /api/v1/catalog/services
  fastify.route({
    method: "GET",
    url: "/catalog/services",
    schema: schemas.getCatalogSchema,
    handler: handlers.getCatalogHandler(fastify)
  });
};
