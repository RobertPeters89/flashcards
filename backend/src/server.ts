import { app } from "./app";
import { connectDatabase } from "./database";

const port = 3001;

async function startServer() {
  await connectDatabase();

  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error(error);
  process.exit(1);
});