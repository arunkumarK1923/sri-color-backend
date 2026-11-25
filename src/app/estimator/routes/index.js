const schemas = require("../schemas");
const handlers = require("../handlers");

module.exports = async fastify => {
  // POST /api/v1/estimator/calculate
  fastify.route({
    method: "POST",
    url: "/estimator/calculate",
    schema: schemas.calculateEstimateSchema,
    handler: handlers.calculateEstimateHandler(fastify)
  });

  // GET /api/v1/estimator/rates
  fastify.route({
    method: "GET",
    url: "/estimator/rates",
    schema: schemas.getRateCardSchema,
    handler: handlers.getRateCardHandler(fastify)
  });
};
