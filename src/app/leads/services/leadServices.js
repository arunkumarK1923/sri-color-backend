const { createLeadRepository } = require("../repository/leadRepository");

function leadServices() {
  const repository = createLeadRepository();

  function createLeadService() {
    return async ({ body }) => {
      const created = await repository.insert(body);
      return {
        success: true,
        message: "Your site visit inquiry has been scheduled successfully.",
        data: created
      };
    };
  }

  function getLeadsService() {
    return async () => {
      const leads = await repository.findAll();
      return {
        success: true,
        count: leads.length,
        data: leads
      };
    };
  }

  return {
    createLeadService,
    getLeadsService
  };
}

module.exports = leadServices();
