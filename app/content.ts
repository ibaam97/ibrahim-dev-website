// Everything the page says. Edit here; the components only lay it out.

export const siteUrl = "https://ibrahimayodeji.dev";

export const name = "Ibrahim Ayodeji";
export const tagline = "Full-stack engineer in Dublin, building web, mobile and AI products.";

export const links = [
  { label: "GitHub", href: "https://github.com/ibaam97" },
  { label: "LinkedIn", href: "https://linkedin.com/in/ibrahimayodeji-dev" },
  { label: "ibrahimayodeji15@gmail.com", href: "mailto:ibrahimayodeji15@gmail.com" },
];

export type Project = {
  name: string;
  lead: string;
  detail: string;
  tech: string;
  repo: string;
  /** Optional screenshot in /public. Adding one is a one-line change. */
  image?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    name: "CarIQ",
    lead: "An AI car companion for drivers in the UK and Ireland.",
    detail: "Diagnosis, maintenance reminders and a garage finder, with an LLM safety judge and an eval harness.",
    tech: "React Native, FastAPI, PostgreSQL, Claude",
    repo: "github.com/ibaam97/cariq",
  },
  {
    name: "CarIQ Lite",
    lead: "A LangGraph agent that answers from your car's manual and photos.",
    detail: "Runs on AWS, with the infrastructure written in Terraform.",
    tech: "Bedrock, React, Terraform, ECS Fargate",
    repo: "github.com/ibaam97/cariq-lite",
  },
  {
    name: "Guitar Tuner",
    lead: "A tuner and practice app that listens in real time, on your phone.",
    detail: "Eight instruments, with on-device pitch detection.",
    tech: "React Native, Expo",
    repo: "github.com/ibaam97/guitar-tuner",
  },
];

export const diagnosisSteps = [
  { title: "Driver describes the fault", detail: "In their own words." },
  { title: "Claude asks follow-ups", detail: "To narrow down the cause." },
  { title: "Rule-based safety filter", detail: "Fixed rules check the answer." },
  { title: "LLM safety judge", detail: "A model reviews the diagnosis." },
  { title: "Result", detail: "Shown to the driver." },
];

export type Entry = { when: string; title: string; place: string; description?: string };

export const experience: Entry[] = [
  {
    when: "2022 to present",
    title: "Ding",
    place: "Software Engineer",
    description:
      "I build web interfaces for international top-ups and money transfers in React and TypeScript, and backend services in C# and .NET.",
  },
  {
    when: "2025 to 2026",
    title: "FigureFlow",
    place: "Software Engineer (contract)",
    description:
      "I built document search (RAG) for an AI finance assistant, and alerts that flag unusual financial data.",
  },
  {
    when: "2020 to 2022",
    title: "BlackMINT",
    place: "Software Development Lead",
    description:
      "I led a team of four developers building Risingstar, a platform for a non-profit that mentors young Black people into tech careers.",
  },
  {
    when: "2021",
    title: "E-TAP Insure",
    place: "Software Developer (contract)",
    description:
      "I built the first version of the iOS and Android app for a car insurer that sets prices by driving behaviour.",
  },
  {
    when: "2021",
    title: "Clane",
    place: "Software Developer",
    description: "I built a customer onboarding website and the mobile app for a payments provider.",
  },
  {
    when: "2017 to 2020",
    title: "Digital Quest",
    place: "Web Developer",
    description:
      "I developed a healthcare platform for hospitals to record diagnoses and treatment, and interface components for client websites.",
  },
];

export const education: Entry[] = [
  { when: "2026", title: "AI Engineer Certification", place: "Global Dev Experts" },
  { when: "2022", title: "MSc Cloud Computing, First Class Honours", place: "National College of Ireland" },
  { when: "2019", title: "BSc Computer Science", place: "Federal University of Agriculture, Abeokuta" },
];
