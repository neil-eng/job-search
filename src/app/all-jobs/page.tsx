"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BriefcaseBusiness, MapPin, Search, Filter } from "lucide-react";

// ✅ Sample job data
const jobs = [
  {
    id: "1",
    title: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Accra, Ghana",
    type: "Full-Time",
    salary: "GH₵1,200/month",
    description:
      "Work on modern React/Next.js apps, integrating APIs and ensuring a responsive user experience.",
  },
  {
    id: "2",
    title: "Backend Engineer",
    company: "Neon Systems",
    location: "Remote",
    type: "Contract",
    salary: "GH₵1,800/month",
    description:
      "Design REST APIs and integrate Drizzle ORM with Neon PostgreSQL for scalable backend systems.",
  },
  {
    id: "3",
    title: "UI/UX Designer",
    company: "PixelHub Studio",
    location: "Kumasi, Ghana",
    type: "Part-Time",
    salary: "GH₵800/month",
    description:
      "Create wireframes, prototypes, and final UI designs for responsive web and mobile applications.",
  },
  {
    id: "4",
    title: "System Administrator",
    company: "Société Générale Ghana",
    location: "Accra, Ghana",
    type: "Full-Time",
    salary: "GH₵7,000/month",
    description:
      "Manage Windows servers, network security, and ensure system uptime across the organization.",
  },
  {
    id: "5",
    title: "Data Analyst Intern",
    company: "InsightLab Analytics",
    location: "Remote",
    type: "Internship",
    salary: "GH₵500/month",
    description:
      "Assist in cleaning, analyzing, and visualizing datasets using Excel, SQL, and Python tools.",
  },
  {
    id: "6",
    title: "Cloud Support Engineer",
    company: "Cloudify Africa",
    location: "Accra, Ghana",
    type: "Full-Time",
    salary: "GH₵3,200/month",
    description:
      "Provide cloud deployment support and troubleshoot issues on AWS and Azure infrastructure.",
  },
];

export default function JobsPage() {
  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background text-foreground py-24 px-6 md:px-12">
      {/* Header */}
      <div className="max-w-5xl mx-auto mb-10">
        <h1 className="text-4xl font-bold tracking-tight mb-3">
          Browse <span className="text-primary">Jobs</span>
        </h1>
        <p className="text-muted-foreground">
          Explore the latest opportunities and find your next career move.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-4 mb-10">
        <div className="flex items-center border border-border rounded-lg px-3 py-2 w-full md:w-2/3 bg-background/60 backdrop-blur">
          <Search className="w-4 h-4 text-muted-foreground mr-2" />
          <input
            type="text"
            placeholder="Search by title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent flex-1 outline-none text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <Button variant="outline" className="flex items-center gap-2 border-border">
          <Filter className="w-4 h-4" /> Filters
        </Button>
      </div>

      {/* Job Grid */}
      <div className="max-w-5xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.length === 0 ? (
          <p className="text-center text-muted-foreground col-span-full">
            No jobs found.
          </p>
        ) : (
          filteredJobs.map((job) => (
            <Card
              key={job.id}
              className="border border-border backdrop-blur-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
            >
              <CardHeader>
                <CardTitle className="text-lg font-semibold">{job.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{job.company}</p>
              </CardHeader>

              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{job.type}</p>
                <p className="text-sm mb-4 line-clamp-3">{job.description}</p>
                <p className="text-sm font-semibold text-primary mb-3">
                  {job.salary}
                </p>

                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  size="sm"
                >
                  Apply Now
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
