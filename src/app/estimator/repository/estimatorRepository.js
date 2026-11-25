const { ESTIMATOR } = require("../commons/constants");

function createEstimatorRepository() {
  function getRateConfig() {
    return {
      scopes: ESTIMATOR.SCOPES,
      tiers: ESTIMATOR.TIERS
    };
  }

  return {
    getRateConfig
  };
}

module.exports = {
  createEstimatorRepository
};
