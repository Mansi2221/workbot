import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="container flex h-14 items-center px-4">
        <Link href="/" className="font-bold">
          WorkBot
        </Link>
        <nav className="ml-auto flex gap-4 text-sm">
          <Link
            href="/settings"
            className="text-muted-foreground hover:text-foreground"
          >
            Settings
          </Link>
        </nav>
      </div>
    </header>
  );
}
