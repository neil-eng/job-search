"use client";

import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  BriefcaseBusiness,
  MapPin,
  Building2,
} from "lucide-react";

// ✅ Same mock jobs from your jobs page
const jobs = [
  {
    id: "1",
    title: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Accra, Ghana",
    type: "Full-Time",
    salary: "GH₵1,200/month",
    description:
      "We are seeking a skilled Frontend Developer proficient in React and Next.js. You’ll work closely with backend developers to create high-performing, visually appealing web applications. Responsibilities include writing clean code, optimizing performance, and ensuring responsive design.",
    requirements: [
      "Proficiency in React, Next.js, and Tailwind CSS.",
      "Understanding of REST APIs and modern UI patterns.",
      "Experience with Git and agile development.",
    ],
    benefits: ["Remote work options", "Monthly bonuses", "Career development support"],
  },
  {
    id: "2",
    title: "Backend Engineer",
    company: "Neon Systems",
    location: "Remote",
    type: "Contract",
    salary: "GH₵1,800/month",
    description:
      "Build and maintain RESTful APIs using Express, Drizzle ORM, and PostgreSQL. You will ensure backend systems are scalable, secure, and optimized for performance.",
    requirements: [
      "Experience with Node.js, Express, PostgreSQL.",
      "Knowledge of Drizzle ORM and Neon DB is a plus.",
      "Ability to work independently and deliver results.",
    ],
    benefits: ["Flexible hours", "Remote-first culture", "Performance incentives"],
  },
  {
    id: "3",
    title: "UI/UX Designer",
    company: "PixelHub Studio",
    location: "Kumasi, Ghana",
    type: "Part-Time",
    salary: "GH₵800/month",
    description:
      "Collaborate with development teams to craft user-friendly, accessible designs for web and mobile apps.",
    requirements: [
      "Knowledge of Figma, Adobe XD, or similar tools.",
      "Good understanding of design systems and user research.",
    ],
    benefits: ["Creative work culture", "Part-time flexibility"],
  },
  {
    id: "4",
    title: "System Administrator",
    company: "Société Générale Ghana",
    location: "Accra, Ghana",
    type: "Full-Time",
    salary: "GH₵7,000/month",
    description:
      "Ensure stable server performance and security. You’ll oversee network configurations, server updates, and user access control.",
    requirements: [
      "Experience managing Windows servers and networks.",
      "Knowledge of FortiGate firewalls and DHCP/DNS.",
      "Good troubleshooting and communication skills.",
    ],
    benefits: ["Health insurance", "On-site meals", "Annual salary review"],
  },
];

export default function JobDetailsPage() {
  const router = useRouter();
  const { id } = useParams();
  const job = jobs.find((j) => j.id === id);

  if (!job) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center text-center">
        <h2 className="text-2xl font-bold text-primary mb-3">Job Not Found</h2>
        <p className="text-muted-foreground mb-4">
          The job you’re looking for doesn’t exist.
        </p>
        <Button onClick={() => router.push("/jobs")} variant="outline">
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-10">
        {/* LEFT: Job Info */}
        <div className="flex-1 space-y-6">
          <Button
            onClick={() => router.back()}
            variant="outline"
            className="mb-4 flex items-center gap-2 border-border"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>

          <Card className="border border-border backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex flex-col gap-2 mb-4">
                <h1 className="text-3xl font-bold">{job.title}</h1>
                <p className="text-muted-foreground">{job.company}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" /> <span>{job.location}</span>
                  <span className="mx-1">•</span>
                  <BriefcaseBusiness className="w-4 h-4" />{" "}
                  <span>{job.type}</span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {job.description}
              </p>

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2 text-primary">
                  Requirements
                </h3>
                <ul className="list-disc pl-6 text-sm text-muted-foreground space-y-1">
                  {job.requirements.map((req, i) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2 text-primary">
                  Benefits
                </h3>
                <ul className="list-disc pl-6 text-sm text-muted-foreground space-y-1">
                  {job.benefits.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-4">
                <span className="text-xl font-semibold text-primary">
                  {job.salary}
                </span>
             <Button
  onClick={() => router.push(`/apply/${job.id}`)}
  className="bg-primary text-primary-foreground hover:bg-primary/90"
>
  Apply Now
</Button>

              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT: Company Sidebar */}
        <aside className="w-full lg:w-1/3 space-y-6">
          <Card className="border border-border backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">About the Company</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                {job.company} is a leading tech firm in Ghana, focused on creating
                innovative digital solutions. Join our team of passionate
                professionals and help shape the future of technology in Africa.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border backdrop-blur-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-3">Similar Jobs</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                {jobs
                  .filter((j) => j.id !== job.id)
                  .slice(0, 3)
                  .map((j) => (
                    <li
                      key={j.id}
                      className="hover:text-primary cursor-pointer transition-colors"
                      onClick={() => router.push(`/jobs/${j.id}`)}
                    >
                      {j.title} at {j.company}
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
