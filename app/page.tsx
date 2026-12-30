import Image from "next/image";
import { ContactLinks } from "@/components/contact-links";
import { DiagnosisSteps } from "@/components/diagnosis-steps";
import { FretModal } from "@/components/fret-modal";
import { HeroArt } from "@/components/hero-art";
import { ProjectVideo } from "@/components/project-video";
import { education, experience, name, projects, tagline, type Entry, type Project } from "./content";

const gutter = "px-[clamp(20px,5vw,64px)]";
const inner = "mx-auto max-w-[1240px]";
const sectionTitle = "mb-6 text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.1] font-bold tracking-[-0.02em]";
const bigWord = "text-[clamp(3rem,9vw,8rem)] font-bold tracking-[-0.045em]";

function ProjectRow({ project, children }: { project: Project; children?: React.ReactNode }) {
  return (
    <article className="group border-t border-rule py-[clamp(32px,4vw,56px)]">
      <div className="flex flex-wrap items-start gap-x-10 gap-y-6">
        <h3 className="min-w-0 flex-[1_1_300px] text-[clamp(2.5rem,6vw,4.75rem)] leading-none font-bold tracking-[-0.035em]">
          <a
            href={`https://${project.repo}`}
            className="text-ink no-underline group-hover:text-accent hover:text-accent focus-visible:text-accent"
          >
            {project.name}
          </a>
        </h3>
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3">
          <p className="text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.3] font-bold">{project.lead}</p>
          <p className="max-w-[60ch]">{project.detail}</p>
          <p className="text-[15px] text-soft">{project.tech}</p>
          <a
            href={`https://${project.repo}`}
            className="inline-flex min-h-11 items-center self-start font-bold [overflow-wrap:anywhere]"
          >
            {project.repo}
          </a>
        </div>
        {project.image && (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={200}
            height={422}
            className="mx-auto flex-none rounded-[26px]"
          />
        )}
        {project.video?.phone && <ProjectVideo name={project.name} video={project.video} />}
      </div>
      {project.video && !project.video.phone && <ProjectVideo name={project.name} video={project.video} />}
      {children}
    </article>
  );
}

function Timeline({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section>
      <h2 className={sectionTitle}>{title}</h2>
      <ul>
        {entries.map((entry) => (
          <li
            key={entry.title}
            className="grid grid-cols-[96px_minmax(0,1fr)] gap-x-4 gap-y-2 border-t border-rule py-[18px] min-[801px]:grid-cols-[150px_minmax(0,1fr)_minmax(0,1.5fr)] min-[801px]:gap-x-10 min-[801px]:gap-y-1.5"
          >
            <span className="text-soft">{entry.when}</span>
            <span>
              <strong>{entry.title}</strong>
              <br />
              {entry.place}
            </span>
            {entry.description && (
              <span className="col-start-2 min-[801px]:col-auto">{entry.description}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className={`bg-hero py-[clamp(40px,5vw,72px)] text-white ${gutter}`}>
        <div className={`${inner} flex flex-wrap items-center gap-x-10 gap-y-8`}>
          <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-6">
            <h1 className={`${bigWord} leading-[0.92]`}>{name}</h1>
            <p className="max-w-[26ch] text-[clamp(1.25rem,2vw,1.5rem)] leading-[1.35]">{tagline}</p>
            <ContactLinks />
          </div>
          <div className="min-w-0 flex-[1_1_440px]">
            <FretModal>
              <HeroArt />
            </FretModal>
          </div>
        </div>
      </header>

      <main className={gutter}>
        <div className={inner}>
          <section className="pt-[clamp(56px,8vw,112px)] pb-[clamp(24px,4vw,48px)]">
            <h2 className={`${sectionTitle} mb-8`}>Projects</h2>
            <ProjectRow project={projects[0]}>
              <DiagnosisSteps />
            </ProjectRow>
            {projects.slice(1).map((project) => (
              <ProjectRow key={project.name} project={project} />
            ))}
          </section>

          <div className="flex flex-col gap-[clamp(48px,6vw,80px)] pb-[clamp(64px,8vw,112px)]">
            <Timeline title="Experience" entries={experience} />
            <Timeline title="Education" entries={education} />
          </div>
        </div>
      </main>

      <footer className={`bg-hero py-[clamp(48px,7vw,96px)] text-white ${gutter}`}>
        <div className={`${inner} flex flex-col gap-6`}>
          <h2 className={`${bigWord} leading-[0.95]`}>Say hello</h2>
          <ContactLinks />
        </div>
      </footer>
    </>
  );
}
