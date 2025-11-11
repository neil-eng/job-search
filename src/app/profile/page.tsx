"use client";

import { useUser } from "@clerk/nextjs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit, Mail, MapPin, Briefcase, GraduationCap, Star } from "lucide-react";

export default function ProfilePage() {
  const { user } = useUser();

  if (!user) {
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <p className="text-muted-foreground font-mono text-sm">
          Loading your profile...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Banner Section */}
  

      {/* Profile Info */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 -mt-16">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="flex items-end gap-6">
            <img
              src={user.imageUrl}
              alt="Profile"
              className="w-32 h-32 rounded-xl border-4 border-background shadow-xl object-cover"
            />
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                {user.fullName || "User Name"}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Full Stack Developer | React | Node.js | Cloud
              </p>
              <div className="flex items-center gap-2 mt-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4" />
                <span>GP 4244 || "Accra, Ghana"</span>
              </div>
              <div className="flex items-center gap-2 mt-1 text-muted-foreground text-sm">
                <Mail className="w-4 h-4" />
                <span>{user.primaryEmailAddress?.emailAddress}</span>
              </div>
            </div>
          </div>

          <Button className="flex items-center gap-2">
            <Edit className="w-4 h-4" /> Edit Profile
          </Button>
        </div>

        {/* Divider Line */}
        <div className="h-px bg-border my-8"></div>

        {/* About Section */}
        <Card className="mb-8 border border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle>About</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">
              I’m a passionate developer with a focus on building scalable web applications,
              cloud-based systems, and user-friendly interfaces. I love learning new tools
              and collaborating with teams to solve real-world challenges through technology.
            </p>
          </CardContent>
        </Card>

        {/* Experience Section */}
        <Card className="mb-8 border border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" /> Experience
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">Frontend Developer — TechNova Solutions</h3>
                <p className="text-xs text-muted-foreground">
                  Jan 2024 – Present | Accra, Ghana
                </p>
                <p className="text-sm mt-1 text-muted-foreground">
                  Building and optimizing user interfaces with Next.js, ensuring fast and accessible experiences.
                </p>
              </div>

              <div>
                <h3 className="font-semibold">Backend Engineer — Neon Systems</h3>
                <p className="text-xs text-muted-foreground">
                  May 2023 – Dec 2023 | Remote
                </p>
                <p className="text-sm mt-1 text-muted-foreground">
                  Designed REST APIs and integrated Drizzle ORM with Neon PostgreSQL for cloud backends.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Education Section */}
        <Card className="mb-8 border border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-secondary" /> Education
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <h3 className="font-semibold">BSc Information Technology — KNUST</h3>
              <p className="text-xs text-muted-foreground">2025 – Present</p>
              <p className="text-sm mt-1 text-muted-foreground">
                Focused on Networking, System Adminstartion, and cybersecurity.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Skills Section */}
        <Card className="border border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" /> Skills
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {["React", "Next.js", "Node.js", "TypeScript", "Tailwind", "Drizzle ORM", "Data Analysis", "Server Administartion"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs font-mono border border-border rounded-full bg-muted/30 hover:bg-muted/50 transition"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </CardContent>
        </Card>

        <div className="h-16" />
      </div>
    </div>
  );
}
