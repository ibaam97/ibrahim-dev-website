import { links } from "@/app/content";

// Used on the red hero and footer, so the links are white.
export function ContactLinks() {
  return (
    <ul className="flex flex-wrap gap-x-7 gap-y-1">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className="inline-flex min-h-11 items-center font-bold text-white underline underline-offset-[5px] hover:text-white hover:decoration-[3px]"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
