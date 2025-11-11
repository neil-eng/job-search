import { BriefcaseBusiness } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background/90 backdrop-blur-sm mt-10">
      {/* Subtle top divider glow */}
      <div className="h-px w-full bg-linear-to-r from-transparent via-primary/20 to-transparent"></div>

      <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Brand section */}
        <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
          <Link href="/" className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-md">
              <BriefcaseBusiness className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Job<span className="text-primary">Link</span>
            </span>
          </Link>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} JobLink — Connecting Talent & Opportunity
          </p>
        </div>

        {/* Footer navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-10 gap-y-3 text-sm">
          <Link
            href="/about"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            About
          </Link>
          <Link
            href="/employers"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Employers
          </Link>
          <Link
            href="/seekers"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Job Seekers
          </Link>
          <Link
            href="/contact"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Contact
          </Link>
          <Link
            href="/privacy"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            Terms
          </Link>
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-2 px-3 py-2 border border-border rounded-md bg-card/70">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-xs font-mono tracking-tight text-muted-foreground">
            System Operational
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
