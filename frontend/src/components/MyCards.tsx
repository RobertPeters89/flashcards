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

  return (
    <div>
      <CardForm onCardAdded={handleCardAdded} />
      {isLoading && <p>Loading cards...</p>}
      {error && <p role="alert">Cards could not be loaded</p>}
      {cards && <CardList cards={cards} />}
    </div>
  );
}
