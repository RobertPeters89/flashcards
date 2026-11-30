import { authClient } from "./authClient";
import LoginBar from "./components/LoginBar.tsx";
import MyCards from "./components/MyCards";

export default function App() {
  const { data: session } = authClient.useSession();

  return (
    <main>
      <h1>Flashcards</h1>
      <LoginBar />

      {session && <MyCards />}
    </main>
  );
}
