const { CATALOG } = require("../commons/constants");

function createCatalogRepository() {
  function getServices() {
    return CATALOG.SERVICES;
  }

  return {
    getServices
  };
}

module.exports = {
  createCatalogRepository
};
