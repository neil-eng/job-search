"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Briefcase, PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function PostJobPage() {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "",
    salary: "",
    description: "",
  });

  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // For now, log to console or integrate with your API (Node/Drizzle backend)
    console.log("Job Posted:", form);

    alert("✅ Job posted successfully!");
    router.push("/browse"); // redirect to job listings page
  };

  return (
    <main className="mt-24 container mx-auto px-4 max-w-3xl">
      <Card className="border border-border/50 shadow-md backdrop-blur-sm">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="flex items-center gap-2 text-2xl font-bold">
            <Briefcase className="text-primary" />
            Post a New Job
          </CardTitle>
          <div className="text-sm text-muted-foreground">
            Fill in all required details
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold">Job Title</label>
                <Input
                  name="title"
                  placeholder="e.g., Frontend Developer"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold">Company Name</label>
                <Input
                  name="company"
                  placeholder="e.g., TechNova Solutions"
                  value={form.company}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold">Location</label>
                <Input
                  name="location"
                  placeholder="e.g., Accra, Ghana / Remote"
                  value={form.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold">Job Type</label>
                <Input
                  name="type"
                  placeholder="e.g., Full-Time / Part-Time / Contract"
                  value={form.type}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold">Salary</label>
              <Input
                name="salary"
                placeholder="e.g., GH₵3,000/month"
                value={form.salary}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="text-sm font-semibold">Job Description</label>
              <Textarea
                name="description"
                placeholder="Describe the job responsibilities and requirements..."
                value={form.description}
                onChange={handleChange}
                rows={6}
                required
              />
            </div>

            <Button type="submit" className="w-full flex items-center gap-2">
              <PlusCircle size={18} />
              Post Job
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
