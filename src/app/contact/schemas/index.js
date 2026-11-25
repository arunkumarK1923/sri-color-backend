const createContactSchema = {
  description: "Submit a direct contact / callback message",
  tags: ["Contact"],
  body: {
    type: "object",
    required: ["name", "phone", "message"],
    properties: {
      name: { type: "string", minLength: 2 },
      phone: { type: "string", minLength: 10 },
      email: { type: "string" },
      message: { type: "string", minLength: 5 }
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
            name: { type: "string" },
            createdAt: { type: "string" }
          }
        }
      }
    }
  }
};

module.exports = {
  createContactSchema
};
