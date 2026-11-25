const { createContactRepository } = require("../repository/contactRepository");

function contactServices() {
  const repository = createContactRepository();

  function createContactService() {
    return async ({ body }) => {
      const created = await repository.insert(body);
      return {
        success: true,
        message: "Your message has been received. Our team will contact you shortly.",
        data: created
      };
    };
  }

  return {
    createContactService
  };
}

module.exports = contactServices();
