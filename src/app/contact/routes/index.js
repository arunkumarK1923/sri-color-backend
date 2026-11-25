const schemas = require("../schemas");
const handlers = require("../handlers");

module.exports = async fastify => {
  // POST /api/v1/contact
  fastify.route({
    method: "POST",
    url: "/contact",
    schema: schemas.createContactSchema,
    handler: handlers.createContactHandler(fastify)
  });
};
