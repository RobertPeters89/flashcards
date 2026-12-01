export function validationCard(body: any, checkKnown = false): string | null {
  if (!body) {
    return "Request body is missing";
  }

  if (typeof body.question !== "string" || body.question.trim() === "") {
    return "Question is required";
  }

  if (typeof body.answer !== "string" || body.answer.trim() === "") {
    return "Answer is required";
  }

  if (body.topic !== undefined && typeof body.topic !== "string") {
    return "Topic must be a string";
  }

  if (body.question.trim().length > 200) {
    return "Question must be at most 200 characters";
  }

  if (body.answer.trim().length > 500) {
    return "Answer must be at most 500 characters";
  }

  if (body.topic !== undefined && body.topic.trim().length > 40) {
    return "Topic must be at most 40 characters";
  }

  if (checkKnown && typeof body.known !== "boolean") {
    return "Known must be true or false";
  }

  return null;
}