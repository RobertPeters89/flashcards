import mongoose from "mongoose";

const cardSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  topic: { type: String, default: "" },
  known: { type: Boolean, default: false },
  ownerId: { type: String, required: true },
});

cardSchema.set("toJSON", {
  transform: (document, card) => {
    return {
      id: card._id.toString(),
      question: card.question,
      answer: card.answer,
      topic: card.topic,
      known: card.known,
    };
  },
});

export const Card = mongoose.model("Card", cardSchema);
