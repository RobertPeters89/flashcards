import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import CardForm from "./CardForm";

test("zeigt die Fehlermeldung, wenn die API mit 400 antwortet", async () => {
  const fakeResponse = {
    ok: false,
    json: async () => ({ error: "Question is required" }),
  };
  vi.stubGlobal("fetch", async () => fakeResponse);

  render(<CardForm onCardAdded={() => {}} />);

  const button = screen.getByRole("button", { name: "Add card" });
  fireEvent.click(button);

  const message = await screen.findByText("Question is required");
  expect(message).toBeInTheDocument();
});
