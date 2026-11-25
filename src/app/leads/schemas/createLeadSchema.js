const createLeadSchema = {
  description: "Create a new quotation / site visit lead inquiry",
  tags: ["Leads"],
  body: {
    type: "object",
    required: ["fullName", "phone", "location", "serviceType"],
    properties: {
      fullName: { type: "string", minLength: 2 },
      phone: { type: "string", minLength: 10, maxLength: 15 },
      email: { type: "string", format: "email" },
      location: { type: "string" },
      serviceType: { type: "string" },
      paintableAreaSqFt: { type: "number", minimum: 50 },
      paintTier: { type: "string", enum: ["Economy", "Premium", "Luxury"] },
      preferredDate: { type: "string" },
      notes: { type: "string" }
    }
  },
  response: {
    201: {
      type: "object",
      properties: {
        success: { type: "boolean" },
        message: { type: "string" },
        data: {
          type: "object",
          properties: {
            id: { type: "string" },
            leadNumber: { type: "string" },
            fullName: { type: "string" },
            phone: { type: "string" },
            serviceType: { type: "string" },
            status: { type: "string" },
            createdAt: { type: "string" }
          }
        }
      }
    }
  }
};

module.exports = createLeadSchema;
