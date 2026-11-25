const calculateEstimateSchema = {
  description: "Calculate ballpark painting cost estimate based on area, scope, and tier",
  tags: ["Estimator"],
  body: {
    type: "object",
    required: ["paintableAreaSqFt"],
    properties: {
      paintableAreaSqFt: { type: "number", minimum: 50, maximum: 100000 },
      scope: {
        type: "string",
        enum: ["interior_repainting", "fresh_interior", "exterior", "wood_polish"],
        default: "interior_repainting"
      },
      tier: {
        type: "string",
        enum: ["economy", "premium", "luxury"],
        default: "premium"
      }
    }
  },
  response: {
    200: {
      type: "object",
      properties: {
        success: { type: "boolean" },
        data: {
          type: "object",
          properties: {
            paintableAreaSqFt: { type: "number" },
            scope: { type: "string" },
            scopeTitle: { type: "string" },
            tier: { type: "string" },
            tierTitle: { type: "string" },
            recommendedBrands: { type: "string" },
            ratePerSqFtMin: { type: "number" },
            ratePerSqFtMax: { type: "number" },
            estimatedTotalMin: { type: "number" },
            estimatedTotalMax: { type: "number" },
            formattedRange: { type: "string" },
            formattedRate: { type: "string" },
            includedFeatures: {
              type: "array",
              items: { type: "string" }
            }
          }
        }
      }
    }
  }
};

const getRateCardSchema = {
  description: "Get current standard rate card and tiers",
  tags: ["Estimator"],
  response: {
    200: {
      type: "object",
      properties: {
        success: { type: "boolean" },
        data: {
          type: "object",
          properties: {
            scopes: { type: "object", additionalProperties: true },
            tiers: { type: "object", additionalProperties: true }
          }
        }
      }
    }
  }
};

module.exports = {
  calculateEstimateSchema,
  getRateCardSchema
};
