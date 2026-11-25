const leadServices = require("../services/leadServices");

function createLeadHandler() {
  const createLead = leadServices.createLeadService();

  return async (request, reply) => {
    const { body } = request;
    const response = await createLead({ body });
    return reply.code(201).send(response);
  };
}

module.exports = createLeadHandler;
