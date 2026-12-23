import { readFileSync } from "node:fs";
import { join } from "node:path";

// The picture is inlined (not an <img>) so its fills can use the theme's
// CSS variables. To swap it, replace app/hero-fret.svg: the wrapper's fixed
// aspect ratio keeps the layout from moving as long as the viewBox stays 570 x 500.
const svg = readFileSync(join(process.cwd(), "app/hero-fret.svg"), "utf8");

export function HeroArt() {
  return (
    <div
      className="aspect-[570/500] w-full max-w-[640px] [&>svg]:block [&>svg]:size-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
