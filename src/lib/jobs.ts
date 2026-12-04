import jobsData from "@/data/jobs.json";

export type Job = {
  slug: string;
  role: string;
  department: string;
  experience: string;
  location: string;
  type: string;
  summary: string;
  description: string[];
  responsibilities: string[];
  requirements: string[];
};

export function getCompany() {
  return jobsData.company;
}
