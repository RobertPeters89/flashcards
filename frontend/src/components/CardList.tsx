import { updateCard } from "../api";
import type { Card, CardListProps } from "../types";

export default function CardList({ cards, onCardUpdate }: CardListProps) {
  async function toggleKnown(card: Card) {
    let newKnown = true;

    if (card.known === true) {
      newKnown = false;
    }

    const changedCard = {
      id: card.id,
      question: card.question,
      answer: card.answer,
      topic: card.topic,
      known: newKnown,
    };

    await updateCard(changedCard);
    onCardUpdate();
  }

  return (
    <section>
      <h2>My cards</h2>

      <ul>
        {cards.map((card) => (
          <li key={card.id}>
            <p>Question: {card.question}</p>
            <p>Answer: {card.answer}</p>
            <p>Topic: {card.topic}</p>
            <p>Known: {card.known ? "yes" : "no"}</p>
            <button type="button" onClick={() => toggleKnown(card)}>
              Toggle known
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}