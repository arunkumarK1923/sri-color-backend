const leadServices = require("../services/leadServices");

function getLeadsHandler() {
  const getLeads = leadServices.getLeadsService();

  return async (request, reply) => {
    const response = await getLeads();
    return reply.code(200).send(response);
  };
}

module.exports = getLeadsHandler;
