import CardItem from "./CardItem";
import type { CardListProps } from "../types";

export default function CardList({ cards, onCardUpdate }: CardListProps) {
  return (
    <section>
      <h2>My cards</h2>

      <ul>
        {cards.map((card) => (
          <CardItem key={card.id} card={card} onCardUpdate={onCardUpdate} />
        ))}
      </ul>
    </section>
  );
}