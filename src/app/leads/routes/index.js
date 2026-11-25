const schemas = require("../schemas");
const handlers = require("../handlers");

module.exports = async fastify => {
  // POST /api/v1/leads - Book quote / site visit
  fastify.route({
    method: "POST",
    url: "/leads",
    schema: schemas.createLeadSchema,
    handler: handlers.createLeadHandler(fastify)
  });

  // GET /api/v1/leads - List all leads
  fastify.route({
    method: "GET",
    url: "/leads",
    schema: schemas.getLeadsSchema,
    handler: handlers.getLeadsHandler(fastify)
  });
};
