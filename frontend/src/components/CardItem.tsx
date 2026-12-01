import { useState } from "react";
import { updateCard } from "../api";
import type { CardItemProps } from "../types";

export default function CardItem({ card, onCardUpdate }: CardItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [question, setQuestion] = useState(card.question);
  const [answer, setAnswer] = useState(card.answer);
  const [topic, setTopic] = useState(card.topic);
  const [errorMessage, setErrorMessage] = useState("");

  async function toggleKnown() {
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

  function startEditing() {
    setQuestion(card.question);
    setAnswer(card.answer);
    setTopic(card.topic);
    setErrorMessage("");
    setIsEditing(true);
  }

  function cancelEditing() {
    setIsEditing(false);
  }

  async function saveCard() {
    setErrorMessage("");

    const changedCard = {
      id: card.id,
      question: question,
      answer: answer,
      topic: topic,
      known: card.known,
    };

    try {
      await updateCard(changedCard);
      setIsEditing(false);
      onCardUpdate();
    } catch (error) {
      const myError = error as Error;
      setErrorMessage(myError.message);
    }
  }

  if (isEditing) {
    return (
      <li>
        <label>
          Question{" "}
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
          />
        </label>

        <label>
          Answer{" "}
          <input
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
          />
        </label>

        <label>
          Topic{" "}
          <input
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          />
        </label>

        <button type="button" onClick={saveCard}>
          Save
        </button>
        <button type="button" onClick={cancelEditing}>
          Cancel
        </button>

        {errorMessage && <p role="alert">{errorMessage}</p>}
      </li>
    );
  }

  return (
    <li>
      <p>Question: {card.question}</p>
      <p>Answer: {card.answer}</p>
      <p>Topic: {card.topic}</p>
      <p>Known: {card.known ? "yes" : "no"}</p>
      <button type="button" onClick={toggleKnown}>
        Toggle known
      </button>
      <button type="button" onClick={startEditing}>
        Edit
      </button>
    </li>
  );
}
