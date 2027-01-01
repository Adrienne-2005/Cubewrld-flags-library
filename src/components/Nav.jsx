import { FaGithub } from "react-icons/fa";
import { SiNpm } from "react-icons/si";
import { PanelLeftOpen } from 'lucide-react';

const navLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/Adrienne-2005/Cubewrld-flags-library',
    icon: FaGithub
  },
  {
    label: 'npm',
    href: 'https://www.npmjs.com/package/cubewrld',
    icon: SiNpm
  }
];

export default function Nav({ isMenuOpen, setIsMenuOpen, menuButtonRef }) {
  return (
    <nav className="sticky top-0 z-50 flex h-16 items-center justify-between gap-2 sm:gap-4 border-b border-slate-200 bg-white px-[3%]">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          ref={menuButtonRef}
          onClick={() => setIsMenuOpen(true)}
          aria-expanded={isMenuOpen}
          aria-controls="menu-drawer"
          aria-label="Open menu"
          className="mr-3 inline-flex lg:hidden size-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-100 cursor-pointer hover:bg-slate-200 hover:text-slate-900 transition-[background-color,color,scale] duration-200 motion-safe:active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-slate-400"
        >
          <PanelLeftOpen className="size-5" aria-hidden="true" />
        </button>

        <figure className="flex min-w-0 items-center gap-2">
          <img src={`${import.meta.env.BASE_URL}nav-icon.svg`} alt="Cubewrld logo" className="w-8 h-auto shrink-0"/>
          <p className="truncate font-semibold text-base sm:text-lg">
            Cubewrld
            <span className="hidden sm:inline text-xs text-white bg-slate-600 font-normal ml-4 px-3 py-px rounded-full">
              v.1.0.0
            </span>
          </p>
        </figure>
      </div>

      <div className="flex shrink-0 items-center gap-4 sm:gap-3">
        {navLinks.map(function ({ label, href, icon: Icon }) {
          return (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-100 px-3 text-sm font-medium hover:bg-slate-200 hover:text-slate-900 hover:border-slate-300 transition-[background-color,border-color,color,scale] duration-200 motion-safe:active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-slate-400"
            >
              <Icon className="size-5 shrink-0" aria-hidden="true" />

              <span className="hidden sm:inline">
                {label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  )
}