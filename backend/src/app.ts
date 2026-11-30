// Express ist das Framework, das HTTP-Anfragen entgegennimmt
import express from "express";

// Wir erstellen die App und exportieren sie, damit server.ts und die Tests sie nutzen können
export const app = express();

// Damit Express JSON im Body einer Anfrage lesen kann (zum Beispiel beim Anlegen einer Karte)
app.use(express.json());

// Health-Route: zeigt, dass der Server läuft
app.get("/api/health", (request, response) => {
  response.json({ status: "ok" });
});

// Diese Funktion läuft nur, wenn keine Route oben gepasst hat: unbekannte Adresse = 404
app.use((request, response) => {
  response.status(404).json({ error: "Not found" });
});

// Zentraler Error-Handler: fängt alle Fehler der App ab.
// Express erkennt ihn daran, dass die Funktion genau vier Parameter hat.
app.use(
  (
    error: Error,
    request: express.Request,
    response: express.Response,
    next: express.NextFunction,
  ) => {
    // Den Fehler schreiben wir ins Terminal, damit wir ihn sehen
    console.error(error);
    // Dem Browser sagen wir nur allgemein, dass etwas schiefging
    response.status(500).json({ error: "Internal server error" });
  },
);
