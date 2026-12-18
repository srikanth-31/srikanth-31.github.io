import { contact, profile } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="bg-alt">
      <div className="mx-auto max-w-[1080px] px-5 py-6 text-xs text-subtle sm:px-8">
        <p className="border-b border-line pb-4">
          Built with React, TypeScript, Tailwind CSS and Framer Motion. Project descriptions are kept generic to respect employer
          confidentiality.
        </p>
        <div className="flex flex-col justify-between gap-3 pt-4 sm:flex-row">
          <p>
            Copyright © {new Date().getFullYear()} {profile.name}. {profile.location}.
          </p>
          <ul className="flex gap-4">
            <li>
              <a href={`mailto:${contact.email}`} className="hover:underline">
                Email
              </a>
            </li>
            <li>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={contact.github} target="_blank" rel="noreferrer" className="hover:underline">
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
