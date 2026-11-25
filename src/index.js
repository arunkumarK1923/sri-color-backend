require("dotenv").config({ quiet: true });
const fastify = require("fastify");
const cors = require("@fastify/cors");
const fastifySwagger = require("@fastify/swagger");
const fastifySwaggerUi = require("@fastify/swagger-ui");
const fastifyHealthcheck = require("fastify-healthcheck");

const { CORS_OPTIONS } = require("./app/core/commons/corsOptions");

// Routers
const leadsRouter = require("./app/leads/routes");
const estimatorRouter = require("./app/estimator/routes");
const catalogRouter = require("./app/catalog/routes");
const contactRouter = require("./app/contact/routes");

async function buildApp() {
  const app = fastify({
    logger: {
      level: process.env.LOG_LEVEL || "info",
      transport:
        process.env.NODE_ENV === "development"
          ? {
              target: "pino/file",
              options: { destination: 1 }
            }
          : undefined
    }
  });

  // CORS
  await app.register(cors, CORS_OPTIONS);

  // Healthcheck
  await app.register(fastifyHealthcheck, {
    healthcheckUrl: "/healthcheck"
  });

  // Swagger Documentation
  await app.register(fastifySwagger, {
    openapi: {
      info: {
        title: "Sri Color Corp (Brush & Beyond) API",
        description: "Specialized Painting & Surface Finishing Services API",
        version: "1.0.0"
      },
      servers: [
        {
          url: `http://localhost:${process.env.PORT || 4000}`,
          description: "Local Server"
        }
      ]
    }
  });

  await app.register(fastifySwaggerUi, {
    routePrefix: "/documentation",
    uiConfig: {
      docExpansion: "list",
      deepLinking: false
    }
  });

  // Register API domain routes with prefix
  const apiPrefix = process.env.API_PREFIX || "/api/v1";
  await app.register(leadsRouter, { prefix: apiPrefix });
  await app.register(estimatorRouter, { prefix: apiPrefix });
  await app.register(catalogRouter, { prefix: apiPrefix });
  await app.register(contactRouter, { prefix: apiPrefix });

  // The frontend is served by its own application.
  app.setNotFoundHandler((request, reply) => {
    return reply.code(404).send({
      statusCode: 404,
      error: "Not Found",
      message: `Route ${request.method}:${request.url} not found`
    });
  });

  return app;
}

async function start() {
  try {
    const app = await buildApp();
    const port = Number(process.env.PORT) || 4000;
    const host = process.env.HOST || "0.0.0.0";

    await app.listen({ port, host });
    app.log.info(`Sri Color Corp server running at http://${host}:${port}`);
    app.log.info(`API Documentation available at http://${host}:${port}/documentation`);
  } catch (err) {
    console.error("Error starting server:", err);
    process.exit(1);
  }
}

if (require.main === module) {
  start();
}

module.exports = {
  buildApp,
  start
};
