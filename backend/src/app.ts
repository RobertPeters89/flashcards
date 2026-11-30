import express from "express";

export const app = express();

app.use(express.json());

app.get("/api/health", (request, response) => {
  response.json({ status: "ok" });
});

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