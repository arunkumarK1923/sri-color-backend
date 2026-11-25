const { test, describe, after } = require("node:test");
const assert = require("node:assert");
const { buildApp } = require("../src/index");

describe("API & UI Services Integration Tests", async () => {
  let app;
  after(async () => { if (app) await app.close(); });

  test("setup fastify app", async () => {
    app = await buildApp();
    assert.ok(app);
  });

  test("GET /healthcheck returns 200 OK", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/healthcheck"
    });
    assert.strictEqual(response.statusCode, 200);
  });

  test("GET / returns JSON 404 because UI has its own server", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/"
    });
    assert.strictEqual(response.statusCode, 404);
    assert.strictEqual(response.json().error, "Not Found");
  });

  test("POST /api/v1/estimator/calculate calculates ballpark range", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/v1/estimator/calculate",
      payload: {
        paintableAreaSqFt: 1500,
        scope: "interior_repainting",
        tier: "premium"
      }
    });

    assert.strictEqual(response.statusCode, 200);
    const json = JSON.parse(response.body);
    assert.strictEqual(json.success, true);
    assert.strictEqual(json.data.paintableAreaSqFt, 1500);
    assert.ok(json.data.estimatedTotalMin > 0);
    assert.ok(json.data.estimatedTotalMax >= json.data.estimatedTotalMin);
    assert.ok(json.data.formattedRange.includes("₹"));
  });

  test("GET /api/v1/estimator/rates returns scopes and tiers", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/api/v1/estimator/rates"
    });

    assert.strictEqual(response.statusCode, 200);
    const json = JSON.parse(response.body);
    assert.strictEqual(json.success, true);
    assert.ok(json.data.scopes.interior_repainting);
    assert.ok(json.data.tiers.premium);
  });

  test("GET /api/v1/catalog/services returns services list", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/api/v1/catalog/services"
    });

    assert.strictEqual(response.statusCode, 200);
    const json = JSON.parse(response.body);
    assert.strictEqual(json.success, true);
    assert.strictEqual(json.data.length, 4);
    assert.strictEqual(json.data[0].id, "wall-painting");
  });

  test("POST /api/v1/leads creates a new site visit booking", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/v1/leads",
      payload: {
        fullName: "Murugan Textilier",
        phone: "9843210987",
        email: "murugan@textiles.com",
        location: "Avinashi Road, Tiruppur",
        serviceType: "Industrial & Metal Coatings",
        paintableAreaSqFt: 4500,
        paintTier: "Premium",
        preferredDate: "2026-11-29",
        notes: "Warehouse metal truss restoration and anti-corrosive primer"
      }
    });

    assert.strictEqual(response.statusCode, 201);
    const json = JSON.parse(response.body);
    assert.strictEqual(json.success, true);
    assert.ok(json.data.id);
    assert.ok(json.data.leadNumber);
  });

  test("GET /api/v1/leads returns list of leads", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/api/v1/leads"
    });

    assert.strictEqual(response.statusCode, 200);
    const json = JSON.parse(response.body);
    assert.strictEqual(json.success, true);
    assert.ok(json.count >= 1);
  });

  test("POST /api/v1/contact submits a message", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/api/v1/contact",
      payload: {
        name: "Karthik Raja",
        phone: "9080037569",
        email: "karthik@example.com",
        message: "Need quote for painting villa exterior in Saravanampatti"
      }
    });

    assert.strictEqual(response.statusCode, 201);
    const json = JSON.parse(response.body);
    assert.strictEqual(json.success, true);
    assert.ok(json.data.id);
  });
});
