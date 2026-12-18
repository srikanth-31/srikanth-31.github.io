import { useState } from 'react';
import { contact, profile } from '../data/portfolio';

export function Footer() {
  const [copied, setCopied] = useState(false);

  // Email links don't open anything for visitors without a mail app (or inside
  // some previews), so clicking also copies the address and says so.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the address is visible anyway */
    }
  };

  return (
    <footer className="bg-alt">
      <div className="mx-auto max-w-[1080px] px-5 pt-6 pb-20 text-xs text-subtle sm:px-8 sm:pb-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p>
            Copyright © {new Date().getFullYear()} {profile.name}. {profile.location}.
          </p>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <li>
              <a
                href={`mailto:${contact.email}`}
                onClick={copyEmail}
                className="hover:underline"
                title={contact.email}
                aria-label={`Email ${contact.email}`}
              >
                Email
              </a>
              <span role="status" className="ml-1.5 text-[#248a3d] dark:text-[#30d158]">
                {copied ? 'Copied' : ''}
              </span>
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
