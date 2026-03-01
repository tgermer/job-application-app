import { auth } from "@/lib/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { MobileNav } from "./Sidebar";

export async function Header() {
  const session = await auth();
  const user = session?.user;

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <header className="relative flex h-14 items-center justify-between px-6">
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-primary/20 via-primary/10 to-transparent" />
      <MobileNav />
      <div className="hidden md:block" />
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <span className="text-sm font-medium text-muted-foreground">
          {user?.name}
        </span>
        <Avatar className="h-8 w-8 ring-2 ring-transparent transition-all duration-200 hover:ring-primary/20">
          {user?.image && (
            <AvatarImage src={user.image} alt={user.name || ""} />
          )}
          <AvatarFallback className="text-xs bg-primary/10 text-primary font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
