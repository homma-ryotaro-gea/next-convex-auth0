import { Button } from "@/components/ui/button";
import { auth0 } from "@/lib/auth0";
import Link from "next/link";

const SignInPage = async () => {
  // Fetch the user session
  const session = await auth0.getSession();

  // If no session, show sign-up and login buttons
  if (!session) {
    return (
      <main>
        <Link href="/auth/login?screen_hint=signup">
          <Button>Sign up</Button>
        </Link>
        <Link href="/auth/login">
          <Button>Log in</Button>
        </Link>
      </main>
    );
  }

  // If session exists, show a welcome message and logout button
  return (
    <main>
      <h1>Welcome, {session.user.name}!</h1>
      <p>
        <Link href="/auth/logout">
          <Button>Log out</Button>
        </Link>
      </p>
    </main>
  );
};

export default SignInPage;
