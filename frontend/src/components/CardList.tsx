import type { CardListProps } from "../types";

export default function CardList({ cards }: CardListProps) {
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
          </li>
        ))}
      </ul>
    </section>
  );
}
