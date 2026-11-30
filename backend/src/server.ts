// Die fertige App aus app.ts holen
import { app } from "./app";

// Auf diesem Port läuft das Backend
const port = 3001;

// Den Server starten und eine Meldung im Terminal ausgeben
app.listen(port, () => {
  console.log(`Server läuft auf http://localhost:${port}`);
});
