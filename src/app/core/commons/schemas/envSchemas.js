const envSchema = {
  type: "object",
  required: ["PORT"],
  properties: {
    PORT: {
      type: "number",
      default: 4000
    },
    HOST: {
      type: "string",
      default: "0.0.0.0"
    },
    NODE_ENV: {
      type: "string",
      default: "development"
    },
    APP_NAME: {
      type: "string",
      default: "sri-color-corp"
    },
    API_PREFIX: {
      type: "string",
      default: "/api/v1"
    },
    COMPANY_NAME: {
      type: "string",
      default: "Sri Color Corp"
    },
    BRAND_NAME: {
      type: "string",
      default: "Sri color corporation"
    },
    SUPPORT_PHONE: {
      type: "string",
      default: "+91 90800 37569"
    },
    SUPPORT_EMAIL: {
      type: "string",
      default: "info@sricolorscorporation.in"
    },
    SERVICE_REGIONS: {
      type: "string",
      default: "Coimbatore & Tiruppur"
    }
  }
};

module.exports = {
  envSchema
};
