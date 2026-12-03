import jobsData from "@/data/jobs.json";

export type Job = (typeof jobsData.jobs)[number];
export function getCompany() { return jobsData.company; }
