import { Router } from "express";
import { Card } from "./Card";
import { validationCard } from "./validationCard";
import mongoose from "mongoose";

export const cardRoutes = Router();

cardRoutes.post("/", async (request, response) => {
  const data = request.body;
  const userId = response.locals.userId;

  const errorMessage = validationCard(data);
  if (errorMessage) {
    return response.status(400).json({ error: errorMessage });
  }

  const newCard = {
    question: data.question.trim(),
    answer: data.answer.trim(),
    topic: (data.topic ?? "").trim(),
    ownerId: userId,
  };

  const card = await Card.create(newCard);

  response.status(201).json(card);
});

cardRoutes.get("/", async (request, response) => {
  const userId = response.locals.userId;

  const cards = await Card.find({ ownerId: userId });

  response.json(cards);
});

cardRoutes.put("/:id", async (request, response) => {
  const cardId = request.params.id;
  const data = request.body;
  const userId = response.locals.userId;

  if (!mongoose.isValidObjectId(cardId)) {
    return response.status(404).json({ error: "Card not found" });
  }

  const errorMessage = validationCard(data, true);
  if (errorMessage) {
    return response.status(400).json({ error: errorMessage });
  }

  const updatedValues = {
    question: data.question.trim(),
    answer: data.answer.trim(),
    topic: (data.topic ?? "").trim(),
    known: data.known,
  };

  const card = await Card.findOneAndUpdate(
    { _id: cardId, ownerId: userId },
    updatedValues,
    { new: true },
  );

  if (!card) {
    return response.status(404).json({ error: "Card not found" });
  }

  response.json(card);
});

cardRoutes.delete("/:id", async (request, response) => {
  const cardId = request.params.id;
  const userId = response.locals.userId;

  if (!mongoose.isValidObjectId(cardId)) {
    return response.status(404).json({ error: "Card not found" });
  }

  const card = await Card.findOneAndDelete({ _id: cardId, ownerId: userId });

  if (!card) {
    return response.status(404).json({ error: "Card not found" });
  }

  response.status(204).send();
});
