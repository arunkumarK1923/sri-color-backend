const { createEstimatorRepository } = require("../repository/estimatorRepository");

function estimatorServices() {
  const repository = createEstimatorRepository();

  function calculateEstimateService() {
    return async ({ body }) => {
      const { scopes, tiers } = repository.getRateConfig();
      const area = Number(body.paintableAreaSqFt) || 1500;
      const scopeKey = body.scope || "interior_repainting";
      const tierKey = body.tier || "premium";

      const scopeConfig = scopes[scopeKey] || scopes.interior_repainting;
      const tierConfig = tiers[tierKey] || tiers.premium;

      const rateMin = Math.round(scopeConfig.minRate * tierConfig.multiplier);
      const rateMax = Math.round(scopeConfig.maxRate * tierConfig.multiplier);

      const totalMin = Math.round(rateMin * area);
      const totalMax = Math.round(rateMax * area);

      const formattedMin = `₹${totalMin.toLocaleString("en-IN")}`;
      const formattedMax = `₹${totalMax.toLocaleString("en-IN")}`;

      return {
        success: true,
        data: {
          paintableAreaSqFt: area,
          scope: scopeKey,
          scopeTitle: scopeConfig.name,
          tier: tierKey,
          tierTitle: tierConfig.name,
          recommendedBrands: tierConfig.brands,
          ratePerSqFtMin: rateMin,
          ratePerSqFtMax: rateMax,
          estimatedTotalMin: totalMin,
          estimatedTotalMax: totalMax,
          formattedRange: `${formattedMin} - ${formattedMax}`,
          formattedRate: `₹${rateMin} - ₹${rateMax} / SQ.FT`,
          includedFeatures: [
            "Includes branded materials, tools & skilled labour",
            "Floor & furniture masking protection included",
            "Strict 5-step surface prep protocol",
            "Exact quote confirmed after free on-site measurement"
          ]
        }
      };
    };
  }

  function getRateCardService() {
    return async () => {
      return {
        success: true,
        data: repository.getRateConfig()
      };
    };
  }

  return {
    calculateEstimateService,
    getRateCardService
  };
}

module.exports = estimatorServices();
