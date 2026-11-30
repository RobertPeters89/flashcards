import { useState } from "react";
import type { SubmitEvent } from "react";
import { createCard } from "../api";
import type { CardFormProps } from "../types";

export default function CardForm({ onCardAdded }: CardFormProps) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [topic, setTopic] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    setErrorMessage("");

    try {
      await createCard({
        question: question,
        answer: answer,
        topic: topic,
      });

      setQuestion("");
      setAnswer("");
      setTopic("");
      onCardAdded();
    } catch (error) {
      const myError = error as Error;
      setErrorMessage(myError.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add a card</h2>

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

      <button type="submit">Add card</button>

      {errorMessage && <p role="alert">{errorMessage}</p>}
    </form>
  );
}
