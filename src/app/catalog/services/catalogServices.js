const { createCatalogRepository } = require("../repository/catalogRepository");

function catalogServices() {
  const repository = createCatalogRepository();

  function getCatalogService() {
    return async () => {
      const services = repository.getServices();
      return {
        success: true,
        data: services
      };
    };
  }

  return {
    getCatalogService
  };
}

module.exports = catalogServices();
