const getLeadsSchema = {
  description: "List all recent lead inquiries and site visit requests",
  tags: ["Leads"],
  response: {
    200: {
      type: "object",
      properties: {
        success: { type: "boolean" },
        count: { type: "number" },
        data: {
          type: "array",
          items: {
            type: "object",
            properties: {
              id: { type: "string" },
              leadNumber: { type: "string" },
              fullName: { type: "string" },
              phone: { type: "string" },
              location: { type: "string" },
              serviceType: { type: "string" },
              paintTier: { type: "string" },
              paintableAreaSqFt: { type: "number" },
              preferredDate: { type: "string" },
              status: { type: "string" },
              createdAt: { type: "string" }
            }
          }
        }
      }
    }
  }
};

module.exports = getLeadsSchema;
