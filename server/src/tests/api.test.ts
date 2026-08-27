import { readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import app from "../app.js";
import pool from "../config/db.js";

const dir = path.dirname(fileURLToPath(import.meta.url));

beforeAll(async () => {
  const schema = readFileSync(path.join(dir, "../db/schema.sql"), "utf-8");
  const seed = readFileSync(path.join(dir, "../db/seed.sql"), "utf-8");
  await pool.query(schema);
  await pool.query(seed);
});

afterAll(async () => {
  await pool.end();
});

describe("GET /api/facilities", () => {
  it("returns all facilities with their units", async () => {
    const response = await request(app).get("/api/facilities");

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(3);
    for (const facility of response.body.data) {
      expect(facility).toHaveProperty("name");
      expect(Array.isArray(facility.units)).toBe(true);
    }
  });

  it("filters facilities by city", async () => {
    const response = await request(app).get("/api/facilities?city=Columbia");

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);
    for (const facility of response.body.data) {
      expect(facility.city).toBe("Columbia");
    }
  });

  it("matches city case-insensitively", async () => {
    const response = await request(app).get("/api/facilities?city=cOlUmBiA");

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);
    for (const facility of response.body.data) {
      expect(facility.city).toBe("Columbia");
    }
  });
});

describe("PATCH /api/units/:id/reserve", () => {
  it("returns 404 for a unit that does not exist", async () => {
    const response = await request(app).patch("/api/units/9999/reserve");

    expect(response.status).toBe(404);
  });

  it("returns 409 for a unit that is already reserved", async () => {
    // Unit 3 is seeded with available = false.
    const response = await request(app).patch("/api/units/3/reserve");

    expect(response.status).toBe(409);
  });
});
