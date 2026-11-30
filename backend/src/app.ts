import express from "express";
import { fromNodeHeaders, toNodeHandler } from "better-auth/node";
import { auth } from "./auth";
import { requireAuth } from "./requireAuth";
import { cardRoutes } from "./cardRoutes";

export const app = express();

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

app.get("/api/health", (request, response) => {
  response.json({ status: "ok" });
});

app.get("/api/me", requireAuth, async (request, response) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(request.headers),
  });

  response.json(session?.user);
});

app.use("/api/cards", requireAuth, cardRoutes);

app.use((request, response) => {
  response.status(404).json({ error: "Not found" });
});

app.use(
  (
    error: Error,
    request: express.Request,
    response: express.Response,
    next: express.NextFunction,
  ) => {
    console.error(error);
    response.status(500).json({ error: "Internal server error" });
  },
);
