const CORS_OPTIONS = {
  origin: "*",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "Accept",
    "X-Requested-With",
    "x-channel-id",
    "x-request-id"
  ],
  exposedHeaders: ["Content-Disposition"],
  maxAge: 86400
};

module.exports = {
  CORS_OPTIONS
};
