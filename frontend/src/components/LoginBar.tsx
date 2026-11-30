import { authClient } from "../authClient";

export default function LoginBar() {
  const { data: session, isPending, error } = authClient.useSession();

  if (isPending) {
    return <p>Checking login…</p>;
  }

  if (error) {
    return <p>The server cannot be reached. Please try again later.</p>;
  }

  if (!session) {
    return (
      <p>
        Not logged in{" "}
        <button
          type="button"
          onClick={() =>
            authClient.signIn.social({ provider: "github", callbackURL: "/" })
          }
        >
          Log in with GitHub
        </button>
      </p>
    );
  }

  return (
    <p>
      <img src={session.user.image ?? ""} alt="" width="32" height="32" />
      Logged in as {session.user.name}{" "}
      <button type="button" onClick={() => authClient.signOut()}>
        Log out
      </button>
    </p>
  );
}
