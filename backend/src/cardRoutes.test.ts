import request from "supertest";
import { afterEach, expect, test, vi } from "vitest";
import { app } from "./app";
import { auth } from "./auth";
import { Card } from "./Card";

afterEach(() => {
  vi.restoreAllMocks();
});

test("answer without login with 401", async () => {
  vi.spyOn(auth.api, "getSession").mockResolvedValue(null);

  const response = await request(app).get("/api/cards");

  expect(response.status).toBe(401);
  expect(response.body).toEqual({ error: "Not logged in" });
});

test("answer with 400 with invalid card", async () => {
  vi.spyOn(auth.api, "getSession").mockResolvedValue({
    user: { id: "user-1" },
  } as any);

  const response = await request(app)
    .post("/api/cards")
    .send({ question: "", answer: "Some answer" });

  expect(response.status).toBe(400);
  expect(response.body).toEqual({ error: "Question is required" });
});

test("answer with 404 with diffrent card from other user", async () => {
  const cardId = "507f1f77bcf86cd799439011";

  vi.spyOn(auth.api, "getSession").mockResolvedValue({
    user: { id: "user-2" },
  } as any);

  const deleteSpy = vi
    .spyOn(Card, "findOneAndDelete")
    .mockResolvedValue(null as any);

  const response = await request(app).delete("/api/cards/" + cardId);

  expect(response.status).toBe(404);
  expect(response.body).toEqual({ error: "Card not found" });
  expect(deleteSpy).toHaveBeenCalledWith({ _id: cardId, ownerId: "user-2" });
});
