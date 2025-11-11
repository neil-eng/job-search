import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Briefcase, Clock, Sparkles, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { USER_PROGRAMS } from "@/constants";

interface Props {
  params: { id: string };
}

const CandidateProfilePage = ({ params }: Props) => {
  const candidate = USER_PROGRAMS.find(
    (cand) => cand.id.toString() === params.id
  );

  if (!candidate) return notFound();

  return (
    <div className="container mx-auto py-16 px-4 max-w-4xl">
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center text-primary hover:underline mb-8"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Gallery
      </Link>

      <Card className="border border-border bg-card/90 backdrop-blur-sm overflow-hidden">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-start gap-8">
            {/* Profile Image */}
            <div className="shrink-0">
              <img
                src={candidate.profilePic}
                alt={candidate.first_name}
                className="h-40 w-40 rounded-full border border-border object-cover"
              />
            </div>

            {/* Info Section */}
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-foreground mb-2">
                {candidate.first_name}
                <span className="text-primary">.dev</span>
              </h1>

              <p className="text-muted-foreground mb-4">
                {candidate.about}
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {candidate.location}
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4" />
                  {candidate.job_title}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {candidate.employment_type}
                </div>
              </div>

              <div className="mt-6">
                <h2 className="text-lg font-semibold text-foreground mb-2">
                  Key Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {candidate.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm rounded-md bg-primary/10 border border-primary/20 text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Contact Candidate
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CandidateProfilePage;
