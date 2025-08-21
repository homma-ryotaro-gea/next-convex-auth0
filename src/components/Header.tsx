import { Home, MessageSquare } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { ModeToggle } from "./ui/ModeToggle";

const Header = () => {
  return (
    <div className="flex justify-end mb-2 gap-2">
      <Button asChild variant={"outline"}>
        <Link href="/">
          <Home />
        </Link>
      </Button>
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
