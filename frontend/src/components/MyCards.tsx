import useSWR from "swr";
import { fetchCards } from "../api";
import CardForm from "./CardForm";
import CardList from "./CardList";

export default function MyCards() {
  const {
    data: cards,
    mutate,
    error,
    isLoading,
  } = useSWR("/api/cards", fetchCards);

  function handleCardAdded() {
    mutate();
  }

  function handleCardUpdate() {
    mutate();
  }

  let cardsContent = null;

  if (isLoading) {
    cardsContent = <p>Loading cards...</p>;
  } else if (error) {
    cardsContent = <p role="alert">Cards could not be loaded.</p>;
  } else if (cards?.length === 0) {
    cardsContent = <p>You have no cards yet.</p>;
  } else if (cards) {
    cardsContent = <CardList cards={cards} onCardUpdate={handleCardUpdate} />;
  }

  return (
    <div>
      <CardForm onCardAdded={handleCardAdded} />
      {cardsContent}
    </div>
  );
}
