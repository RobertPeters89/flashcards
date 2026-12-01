import { useState } from "react";
import { deleteCard, updateCard } from "../api";
import type { CardItemProps } from "../types";

export default function CardItem({ card, onCardUpdate }: CardItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [question, setQuestion] = useState(card.question);
  const [answer, setAnswer] = useState(card.answer);
  const [topic, setTopic] = useState(card.topic);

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

  function flipCard() {
    if (showAnswer === true) {
      setShowAnswer(false);
    } else {
      setShowAnswer(true);
    }
  }

  function startEditing() {
    setQuestion(card.question);
    setAnswer(card.answer);
    setTopic(card.topic);
    setIsEditing(true);
  }

  function cancelEditing() {
    setIsEditing(false);
  }

  async function saveCard() {
    const changedCard = {
      id: card.id,
      question: question,
      answer: answer,
      topic: topic,
      known: card.known,
    };

    await updateCard(changedCard);
    setIsEditing(false);
    onCardUpdate();
  }

  async function deleteThisCard() {
    await deleteCard(card.id);
    onCardUpdate();
  }

  if (isEditing) {
    return (
      <li className="card">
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

        <div className="card-buttons">
          <button type="button" onClick={saveCard}>
            Save
          </button>
          <button type="button" onClick={cancelEditing}>
            Cancel
          </button>
        </div>
      </li>
    );
  }

  let knownText = "no";

  if (card.known === true) {
    knownText = "yes";
  }

  let flipClass = "card-flip";

  if (showAnswer === true) {
    flipClass = "card-flip flipped";
  }

  return (
    <li className="card">
      <button type="button" className={flipClass} onClick={flipCard}>
        <span className="card-face card-front">
          <span className="card-label">Question</span>
          <span className="card-text">{card.question}</span>
          <span className="card-info">Topic: {card.topic}</span>
          <span className="card-hint">Click to flip</span>
        </span>

        <span className="card-face card-back">
          <span className="card-label">Answer</span>
          <span className="card-text">{card.answer}</span>
          <span className="card-info">Known: {knownText}</span>
          <span className="card-hint">Click to flip</span>
        </span>
      </button>

      <div className="card-buttons">
        <button type="button" onClick={toggleKnown}>
          Toggle known
        </button>
        <button type="button" onClick={startEditing}>
          Edit
        </button>
        <button type="button" onClick={deleteThisCard}>
          Delete
        </button>
      </div>
    </li>
  );
}