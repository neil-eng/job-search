"use client";

import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import { BriefcaseBusiness, Home, PlusCircle, User2 } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

const Navbar = () => {
  const { isSignedIn } = useUser();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-md border-b border-border py-3">
      <div className="container mx-auto flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-md">
            <BriefcaseBusiness className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Job<span className="text-primary">Link</span>
          </span>
        </Link>

        {/* NAVIGATION */}
        <nav className="flex items-center gap-5">
          {isSignedIn ? (
            <>
              <Link
                href="/"
                className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
              >
                <Home size={16} />
                <span>Home</span>
              </Link>

              <Link
                href="/all-jobs"
                className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
              >
                <BriefcaseBusiness size={16} />
                <span>Jobs</span>
              </Link>

            

              <Link
                href="/profile"
                className="flex items-center gap-1.5 text-sm hover:text-primary transition-colors"
              >
                <User2 size={16} />
                <span>Profile</span>
              </Link>

              <Button
                asChild
                variant="outline"
                className="ml-2 border-primary/40 text-primary hover:bg-primary/10"
              >
                <Link href="/post-job">Post a Job</Link>
              </Button>

              <UserButton afterSignOutUrl="/" />
            </>
          ) : (
            <>
              <SignInButton mode="modal">
                <Button
                  variant="outline"
                  className="border-primary/40 text-primary hover:bg-primary/10"
                >
                  Sign In
                </Button>
              </SignInButton>

              <SignUpButton mode="modal">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Sign Up
                </Button>
              </SignUpButton>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
