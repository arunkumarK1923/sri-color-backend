const estimatorServices = require("../services/estimatorServices");

function calculateEstimateHandler() {
  const calculate = estimatorServices.calculateEstimateService();

  return async (request, reply) => {
    const { body } = request;
    const response = await calculate({ body });
    return reply.code(200).send(response);
  };
}

function getRateCardHandler() {
  const getRateCard = estimatorServices.getRateCardService();

  return async (request, reply) => {
    const response = await getRateCard();
    return reply.code(200).send(response);
  };
}

module.exports = {
  calculateEstimateHandler,
  getRateCardHandler
};
