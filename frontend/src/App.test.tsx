import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";

test("App zeigt die Überschrift Flashcards", () => {
  // 1. Die App im simulierten Browser anzeigen
  render(<App />);

  // 2. Das Element mit dem Text "Flashcards" suchen
  const heading = screen.getByText("Flashcards");

  // 3. Prüfen, dass es auf der Seite steht
  expect(heading).toBeInTheDocument();
});
