import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";

test("App zeigt die Überschrift Flashcards", () => {
  render(<App />);

  const heading = screen.getByText("Flashcards");

  expect(heading).toBeInTheDocument();
});
