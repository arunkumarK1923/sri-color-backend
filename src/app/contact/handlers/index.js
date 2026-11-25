const contactServices = require("../services/contactServices");

function createContactHandler() {
  const createContact = contactServices.createContactService();

  return async (request, reply) => {
    const { body } = request;
    const response = await createContact({ body });
    return reply.code(201).send(response);
  };
}

module.exports = {
  createContactHandler
};
