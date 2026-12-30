import type { Project } from "@/app/content";

// Silent, and nothing but the poster loads until someone presses play.
export function ProjectVideo({ name, video }: { name: string; video: NonNullable<Project["video"]> }) {
  const id = `${name.toLowerCase().replaceAll(" ", "-")}-video`;
  return (
    <figure className={video.phone ? "mx-auto w-[280px] flex-none" : "mt-[clamp(32px,4vw,56px)]"}>
      <video
        controls
        muted
        playsInline
        preload="none"
        poster={video.poster}
        width={video.phone?.width ?? 1600}
        height={video.phone?.height ?? 1000}
        aria-label={`${name} demo, silent video`}
        aria-describedby={id}
        className={`block h-auto w-full border border-rule focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent ${video.phone ? "rounded-[26px]" : "rounded-2xl"}`}
      >
        <source src={video.src} type="video/mp4" />
        <a href={video.src}>Download the {name} demo video</a>
      </video>
      <figcaption className="mt-3 max-w-[70ch] text-[15px] text-soft">{video.caption}</figcaption>
      <p id={id} className="sr-only">
        {video.description}
      </p>
    </figure>
  );
}
