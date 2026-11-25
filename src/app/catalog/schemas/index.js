const getCatalogSchema = {
  description: "Get full catalog of specialized painting and coating services",
  tags: ["Catalog"],
  response: {
    200: {
      type: "object",
      properties: {
        success: { type: "boolean" },
        data: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              badge: { type: "string" },
              icon: { type: "string" },
              title: { type: "string" },
              description: { type: "string" },
              highlights: { type: "array", items: { type: "string" } },
              texturePills: { type: "array", items: { type: "string" } }
            }
          }
        }
      }
    }
  }
};

module.exports = {
  getCatalogSchema
};
