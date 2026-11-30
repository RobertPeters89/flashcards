// supertest schickt Anfragen an die App, ohne dass ein echter Server laufen muss
import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "./app";

// describe gruppiert zusammengehörige Tests
describe("GET /api/health", () => {
  // it beschreibt einen einzelnen Test
  it("antwortet mit Status 200 und { status: 'ok' }", async () => {
    // 1. Eine GET-Anfrage an die Health-Route schicken
    const response = await request(app).get("/api/health");

    // 2. Prüfen, dass der Status 200 ist
    expect(response.status).toBe(200);
    // 3. Prüfen, dass der Body genau { status: "ok" } ist
    expect(response.body).toEqual({ status: "ok" });
  });
});
