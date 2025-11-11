"use client";

import { useParams, useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BriefcaseBusiness, MapPin, Building2, ArrowLeft } from "lucide-react";
import { useState } from "react";

const jobs = [
  {
    id: "1",
    title: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Accra, Ghana",
    type: "Full-Time",
    salary: "GH₵1,200/month",
  },
  {
    id: "2",
    title: "Backend Engineer",
    company: "Neon Systems",
    location: "Remote",
    type: "Contract",
    salary: "GH₵1,800/month",
  },
  {
    id: "3",
    title: "UI/UX Designer",
    company: "PixelHub Studio",
    location: "Kumasi, Ghana",
    type: "Part-Time",
    salary: "GH₵800/month",
  },
  {
    id: "4",
    title: "System Administrator",
    company: "Société Générale Ghana",
    location: "Accra, Ghana",
    type: "Full-Time",
    salary: "GH₵7,000/month",
  },
];

export default function ApplyNowPage() {
  const { id } = useParams();
  const router = useRouter();
  const job = jobs.find((j) => j.id === id);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    portfolio: "",
    coverLetter: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`✅ Application submitted for ${job?.title}!`);
    router.push("/jobs");
  };

  if (!job) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center text-center">
        <h2 className="text-2xl font-bold text-primary mb-3">Job Not Found</h2>
        <p className="text-muted-foreground mb-4">The job you’re applying for doesn’t exist.</p>
        <Button onClick={() => router.push("/jobs")} variant="outline">
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header with Job Info */}
        <Button
          onClick={() => router.back()}
          variant="outline"
          className="flex items-center gap-2 border-border"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>

        <Card className="border border-border backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex flex-col gap-2 mb-2">
              <h1 className="text-3xl font-bold">{job.title}</h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Building2 className="w-4 h-4" /> <span>{job.company}</span>
                <span className="mx-1">•</span>
                <MapPin className="w-4 h-4" /> <span>{job.location}</span>
              </div>
            </div>
            <div className="flex justify-between items-center mt-3">
              <span className="text-sm text-muted-foreground">{job.type}</span>
              <span className="text-lg font-semibold text-primary">{job.salary}</span>
            </div>
          </CardContent>
        </Card>

        {/* Application Form */}
        <Card className="border border-border backdrop-blur-sm">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold mb-6 text-primary">Apply for this position</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name</label>
                  <Input
                    required
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <Input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone Number</label>
                  <Input
                    required
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+233..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Portfolio / CV Link</label>
                  <Input
                    name="portfolio"
                    value={form.portfolio}
                    onChange={handleChange}
                    placeholder="https://yourportfolio.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Cover Letter</label>
                <Textarea
                  required
                  name="coverLetter"
                  value={form.coverLetter}
                  onChange={handleChange}
                  placeholder="Write a short cover letter..."
                  className="min-h-[120px]"
                />
              </div>

              <Button type="submit" className="w-full bg-primary text-primary-foreground">
                Submit Application
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
