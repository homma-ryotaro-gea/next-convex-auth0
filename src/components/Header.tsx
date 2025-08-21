import { auth0 } from "@/lib/auth0";
import { Home, LogIn, LogOut, MessageSquare } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { ModeToggle } from "./ui/ModeToggle";

const Header = async () => {
  // Fetch the user session
  const session = await auth0.getSession();
  console.log(session);
  return (
    <div className="flex justify-end mb-2 gap-2">
      <Button asChild variant={"outline"}>
        <Link href="/">
          <Home />
        </Link>
      </Button>
      {session ? (
        <Button asChild variant={"outline"}>
          <Link href="/auth/logout">
            <LogOut />
          </Link>
        </Button>
      ) : (
        <Button asChild variant={"outline"}>
          <Link href="/auth/login">
            <LogIn />
          </Link>
        </Button>
      )}
      <Button asChild variant={"outline"}>
        <Link href="/chat">
          <MessageSquare />
        </Link>
      </Button>
      <ModeToggle />
    </div>
  );
};

export default Header;
