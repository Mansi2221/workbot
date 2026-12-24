"use client";

import { useEffect } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <h2 className="text-2xl font-bold">Something went wrong</h2>
      <p className="max-w-md text-muted-foreground">
        An unexpected error occurred. You can try again or head back to the home
        page.
      </p>
      {error.digest && (
        <code className="text-xs text-muted-foreground">
          Error ID: {error.digest}
        </code>
      )}
      <div className="flex gap-3">
        <button onClick={reset} className={buttonVariants()}>
          Try Again
        </button>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          Home
        </Link>
      </div>
    </div>
  );
}
