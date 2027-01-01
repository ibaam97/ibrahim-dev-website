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
  /** Optional silent demo, with its files in /public. The description is read out by screen readers. */
  video?: {
    src: string;
    poster: string;
    caption: string;
    description: string;
    /** Only for phone recordings: their size in pixels. They sit beside the text, at phone width. */
    phone?: { width: number; height: number };
  };
};

export const projects: Project[] = [
  {
    name: "CarIQ",
    lead: "An AI car companion for drivers in the UK and Ireland.",
    detail: "Diagnosis, maintenance reminders and a garage finder, with an LLM safety judge and an eval harness.",
    tech: "React Native, FastAPI, PostgreSQL, Claude",
    repo: "github.com/ibaam97/cariq",
    video: {
      src: "/cariq-demo.mp4",
      poster: "/cariq-demo.jpg",
      phone: { width: 804, height: 1748 },
      caption:
        "A real answer, with the wait sped up. Recorded in the iOS simulator, with garage details blurred. No sound.",
      description:
        "The video starts a diagnosis for a 2018 Toyota Corolla. The driver types that it is slow to start on cold mornings and the engine turns over slowly. The app asks how old the battery is, and the driver says about five years and never changed. The result is a weak or failing battery, with 82% confidence. It explains why, lists two other possible causes, and estimates €80 to €130 for a do-it-yourself repair or €100 to €170 at a garage. The driver then taps Find a garage and sees a list of nearby garages, with their details blurred.",
    },
  },
  {
    name: "Fret",
    lead: "An AI pet I built to live on this site.",
    detail: "He learns riffs from visitors, and Claude acts as his guitar teacher.",
    tech: "TypeScript, Web Components, Cloudflare Workers, D1, Claude",
    repo: "github.com/ibaam97/fret",
  },
  {
    name: "CarIQ Lite",
    lead: "A LangGraph agent that answers from your car's manual and photos.",
    detail: "Runs on AWS, with the infrastructure written in Terraform.",
    tech: "Bedrock, React, Terraform, ECS Fargate",
    repo: "github.com/ibaam97/cariq-lite",
    video: {
      src: "/cariq-lite-demo.mp4",
      poster: "/cariq-lite-demo.jpg",
      caption:
        "A real answer, with the wait sped up, then its trace in LangSmith. The car manual is a fictional sample. No sound.",
      description:
        "The video opens a Toyota Corolla in CarIQ Lite and starts a chat. The question “What does this light mean?” is typed and a dashboard photo is attached. The answer says it is the amber engine management light, that the car can be driven with caution, and to book a garage, with 80% confidence. It cites pages 4 and 15 of the sample manual, and the page 4 passage is opened. The video then shows the same answer in LangSmith, scrolling through the agent’s steps and opening the manual search and the safety judge.",
    },
  },
  {
    name: "Guitar Tuner",
    lead: "A tuner and practice app that listens in real time, on your phone.",
    detail: "Eight instruments, with on-device pitch detection.",
    tech: "React Native, Expo",
    repo: "github.com/ibaam97/guitar-tuner",
    video: {
      src: "/guitar-tuner-demo.mp4",
      poster: "/guitar-tuner-demo.jpg",
      phone: { width: 720, height: 1566 },
      caption: "Recorded in the iOS simulator with generated guitar notes.",
      description:
        "The video tunes a guitar in standard tuning. The low E string starts flat and is brought up until the app says it is in tune. The A string comes down from sharp and the D string comes up from flat, and then G, B and high E are all in tune. The video then moves to a practice session, playing down the A minor pentatonic scale from C5 to A2. Each note lights up on a fretboard as it is played, and the app marks it as in range.",
    },
  },
];

// The creature in the hero. Numbers here come from Fret's learner: 1 - 0.5 * 0.55^n.
export const fret = {
  api: "https://fret-worker.ibrahimayodeji.workers.dev",
  hint: "Teach me a riff?",
  title: "Meet Fret",
  lead: "A small creature learning guitar. Play him a riff and he tries to play it back. He fumbles at first and gets better the more you show him.",
  howToPlay: "Tap the strings, drag across them to strum, or use 1–6 and Q–Y on a keyboard.",
  points: [
    {
      title: "He learns moves, not songs",
      detail: "A move is one note followed by another. Practice on one riff helps any riff that shares its moves.",
    },
    {
      title: "Practice pays off, then levels out",
      detail: "A new move is a coin flip. After two hearings he gets it right 85% of the time, after five 97%.",
    },
    {
      title: "Nothing he can play sounds wrong",
      detail: "Every note is from E minor pentatonic, two on each string.",
    },
    {
      title: "Everyone teaches him",
      detail: "The notes and rhythm of your riffs go into a memory shared by every visitor. He practises each night, and slowly forgets what nobody plays.",
    },
    {
      title: "Claude writes his tunes",
      detail: "It answers a riff he gets right with one of its own, and each night it picks what he practises. How well he plays is still plain counting, not AI.",
    },
  ],
};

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
    place: "Web Developer (internship)",
    description:
      "I developed a healthcare platform for hospitals to record diagnoses and treatment, and interface components for client websites.",
  },
];

export const education: Entry[] = [
  { when: "2026", title: "AI Engineer Certification", place: "Global Dev Experts" },
  { when: "2022", title: "MSc Cloud Computing, First Class Honours", place: "National College of Ireland" },
  { when: "2019", title: "BSc Computer Science", place: "Federal University of Agriculture, Abeokuta" },
];
