import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, MapPin, Clock, UserCheck, ChevronRight, Sparkles } from "lucide-react";
import { USER_PROGRAMS } from "@/constants";

const UserPrograms = () => {
  return (
    <div className="w-full pb-24 pt-16 relative">
      <div className="container mx-auto max-w-6xl px-4">
        {/* HEADER - JOB GALLERY */}
        <div className="bg-card/90 backdrop-blur-sm border border-border rounded-lg overflow-hidden mb-16">
          {/* HEADER BAR */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-background/70">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
              <span className="text-sm text-primary font-medium">Job Gallery</span>
            </div>
            <div className="text-sm text-muted-foreground">Featured Candidates</div>
          </div>

          {/* HEADER CONTENT */}
          <div className="p-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">Explore </span>
              <span className="text-primary">Top Talent</span>
            </h2>

            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
              Browse talented professionals looking for their next opportunity.
            </p>

            {/* STATS */}
            <div className="flex items-center justify-center gap-16 mt-10 font-mono">
              <div className="flex flex-col items-center">
                <p className="text-3xl text-primary">1000+</p>
                <p className="text-sm text-muted-foreground uppercase tracking-wide mt-1">
                  JOB SEEKERS
                </p>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div className="flex flex-col items-center">
                <p className="text-3xl text-primary">24h</p>
                <p className="text-sm text-muted-foreground uppercase tracking-wide mt-1">
                  RESPONSE TIME
                </p>
              </div>
              <div className="w-px h-12 bg-border"></div>
              <div className="flex flex-col items-center">
                <p className="text-3xl text-primary">95%</p>
                <p className="text-sm text-muted-foreground uppercase tracking-wide mt-1">
                  MATCH SUCCESS
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* JOB CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {USER_PROGRAMS.map((candidate) => (
            <Card
              key={candidate.id}
              className="bg-card/90 backdrop-blur-sm border border-border hover:border-primary/50 transition-colors overflow-hidden"
            >
              {/* Card header */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-background/70">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="text-sm text-primary">CAND.{candidate.id}</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  {candidate.experience_level.toUpperCase()}
                </div>
              </div>

              <CardHeader className="pt-6 px-5">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-16 w-16 rounded-full overflow-hidden border border-border">
                    <img
                      src={candidate.profilePic}
                      alt={candidate.first_name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <CardTitle className="text-xl text-foreground">
                      {candidate.first_name}
                      <span className="text-primary">.dev</span>
                    </CardTitle>
                    <div className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                      <MapPin className="h-4 w-4" />
                      {candidate.location}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center gap-4">
                  <div className="px-3 py-1 bg-primary/10 rounded border border-primary/20 text-sm text-primary flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    {candidate.job_title}
                  </div>
                  <div className="text-sm text-muted-foreground flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {candidate.employment_type}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="px-5">
                {/* Skills & Details */}
                <div className="space-y-5 pt-2">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-md bg-primary/10 text-primary mt-0.5">
                      <UserCheck className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">Key Skills</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {candidate.skills.join(", ")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-md bg-secondary/10 text-secondary mt-0.5">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">About</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {candidate.about.substring(0, 120)}...
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="px-5 py-4 border-t border-border">
      <Link href={`/candidates/${candidate.id}`} className="w-full">

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    View Profile
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* CTA SECTION */}
        <div className="mt-16 text-center">
          <Link href="/post-job">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg"
            >
              Post a Job
              <Sparkles className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="text-muted-foreground mt-4">
            Connect with verified professionals and hire faster
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserPrograms;
