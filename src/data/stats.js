import jobs from "./jobs/jobs";
import projects from "./projects/projects";
import studies from "./studies/studies";

// Numbers shown on the site. They are all counted from the data, so every
// claim can be checked against the pages and cannot drift between pages.

export const projectCount = projects.length;

export const degreeCount = studies.length;

// Organisations I have worked for (jobs and internships)
export const employerCount = jobs.length;

export const internshipCount = jobs.filter((job) => job.tag === "Stage").length;

// Distinct organisations I built a project for (personal projects have no client)
export const clientCount = new Set(
  projects.map((project) => project.client).filter(Boolean),
).size;

const MONTHS = [
  "januari",
  "februari",
  "maart",
  "april",
  "mei",
  "juni",
  "juli",
  "augustus",
  "september",
  "oktober",
  "november",
  "december",
];

// "Augustus 2026" -> months since year 0; "heden" -> this month
function toMonthIndex(text, now) {
  const value = text.trim().toLowerCase();
  if (value === "heden") return now.getFullYear() * 12 + now.getMonth();
  const [month, year] = value.split(" ");
  return Number(year) * 12 + MONTHS.indexOf(month);
}

// Total months of work experience (internships and jobs), counted from the
// "date" of every job, both the first and the last month included
export function getWorkMonths(now = new Date()) {
  return jobs.reduce((total, job) => {
    const [start, end] = job.date.split(" - ");
    return total + (toMonthIndex(end, now) - toMonthIndex(start, now) + 1);
  }, 0);
}

export const workMonths = getWorkMonths();
