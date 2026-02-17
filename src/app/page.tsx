import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 border-b">
        <h1 className="text-2xl font-bold text-primary">SmartLib SaaS</h1>
        <div className="space-x-4">
          <Link href="/login">
            <Button variant="ghost">Login</Button>
          </Link>
          <Button>Get Started</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="grow flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-5xl font-extrabold tracking-tight mb-4">
          Manage your Library <span className="text-primary">Smarter.</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-150 mb-8">
          The all-in-one platform for modern libraries. Scale your collection,
          manage members, and automate checkouts with ease.
        </p>
        <div className="flex gap-4">
          <Link href="/login">
            <Button size="lg" className="px-8">
              Open Your Library
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline">
              View Demo
            </Button>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 border-t text-center text-sm text-muted-foreground">
        © 2026 SmartLib SaaS. All rights reserved.
      </footer>
    </div>
  );
}