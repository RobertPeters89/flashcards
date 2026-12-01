import type { Card, NewCard } from "./types.ts";

export async function fetchCards(): Promise<Card[]> {
  const response = await fetch("/api/cards");

  if (!response.ok) {
    throw new Error("Cards could not be loaded");
  }

  return response.json();
}

export async function createCard(newCard: NewCard): Promise<Card> {
  const response = await fetch("/api/cards", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newCard),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error);
  }

  return data;
}

export async function updateCard(card: Card): Promise<Card> {
  const response = await fetch("/api/cards/" + card.id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      question: card.question,
      answer: card.answer,
      topic: card.topic,
      known: card.known,
    }),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error);
  }

  return data;
}

export async function deleteCard(id: string): Promise<void> {
  const response = await fetch("/api/cards/" + id, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Card could not be deleted");
  }
}
