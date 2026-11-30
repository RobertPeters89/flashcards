import { Router } from "express";
import { Card } from "./Card";
import { validationCard } from "./validationCard";

export const cardRoutes = Router();

cardRoutes.post("/", async (request, response) => {
  const errorMessage = validationCard(request.body);

  if (errorMessage) {
    response.status(400).json({ error: errorMessage });
    return;
  }

  const topic = request.body.topic ?? "";

  const card = await Card.create({
    question: request.body.question.trim(),
    answer: request.body.answer.trim(),
    topic: topic.trim(),
    ownerId: response.locals.userId,
  });

  response.status(201).json(card);
});

cardRoutes.get("/", async (request, response) => {
  const cards = await Card.find({ ownerId: response.locals.userId });

  response.json(cards);
});
