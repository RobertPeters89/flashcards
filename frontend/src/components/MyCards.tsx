import useSWR from "swr";
import { fetchCards } from "../api";
import CardForm from "./CardForm";
import CardList from "./CardList";

export default function MyCards() {
    const { data: cards, mutate } = useSWR("/api/cards", fetchCards);

    function handleCardAdded() {
        mutate();
    }

    return (
        <div>
            <CardForm onCardAdded={handleCardAdded} />

            {cards && <CardList cards={cards} />}
        </div>
    );
}