import { useState, useEffect, useRef } from 'react';
import { PanelLeftClose } from 'lucide-react';

const navigation = [
  {
    title: 'Getting started',
    items: [
      { label: 'Introduction' },
      { label: 'Installation' },
      { label: 'Basic usage' },
      { label: 'Customization' },
    ]
  },
  {
    title: 'Explore',
    items: [
      { label: 'All flags' },
      { label: 'Long flags' },
      { label: 'Rect flags' },
      { label: 'Square flags' },
      { label: 'Circle flags' },
    ]
  },
  {
    title: 'Project',
    items: [
      { label: 'About' },
      { label: 'Changelog' },
      { label: 'License' },
      { label: 'Flag attribution' },
    ]
  },
  {
    title: 'Resources',
    items: [
      { label: 'GitHub', href: 'https://github.com/Adrienne-2005/Cubewrld-flags-library' },
      { label: 'npm package', href: 'https://www.npmjs.com/package/cubewrld' },
      { label: 'Report an issue', href: 'https://github.com/Adrienne-2005/Cubewrld-flags-library/issues' },
    ]
  }
];

export default function Menu({ isOpen, setIsOpen, menuButtonRef }) {
  const [isDesktop, setIsDesktop] = useState(function () {
    return window.innerWidth >= 1024;
  });
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(function () {
    function resize() {
      const desktop = window.innerWidth >= 1024;

      setIsDesktop(desktop);

      if (desktop) {
        setIsOpen(false);
      }
    }

    window.addEventListener('resize', resize);

    return function () {
      window.removeEventListener('resize', resize);
    };
  }, [setIsOpen]);

  useEffect(function () {
    if (!isOpen || isDesktop) return;

    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function keyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) return;
      const focusableElements = Array.from(
        drawerRef.current.querySelectorAll(
          'button, a[href], input, select, textarea, summary, [tabindex]'
        )
      ).filter(function (element) {
        return (
          element.tabIndex >= 0 &&
          element.checkVisibility({
            contentVisibilityAuto: true,
            visibilityProperty: true
          }) &&
          !element.matches(':disabled')
        );
      });

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', keyDown);
    return function () {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', keyDown);
      if (window.innerWidth < 1024) {
        menuButton?.focus();
      }
    };
  }, [isOpen, isDesktop, setIsOpen, menuButtonRef]);
  return (
    <>
      <div
        className={`lg:hidden fixed inset-0 z-55 bg-black/40 transition-opacity duration-300 motion-reduce:transition-none ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)} aria-hidden="true"
      />

      <aside
        id="menu-drawer"
        aria-labelledby="menu-title"
        role={isDesktop ? undefined : 'dialog'}
        aria-modal={!isDesktop && isOpen ? true : undefined}
        inert={!isDesktop && !isOpen}
        ref={drawerRef}
        className={`lg:top-16 lg:h-[calc(100dvh-4rem)] fixed top-0 left-0 z-60 h-dvh w-[clamp(240px,50vw,320px)] max-w-[80vw] bg-white border-r border-slate-300 overflow-y-auto transition-transform duration-300 ease-in-out motion-reduce:transition-none lg:sticky lg:w-64 lg:max-w-none lg:shrink-0 lg:translate-x-0 lg:transition-none ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-200">
          <h2 id="menu-title" className="text-xl font-medium text-slate-800">Menu</h2>

          <button
            type="button" ref={closeButtonRef} onClick={() => setIsOpen(false)} aria-label="Close menu"
            className="size-10 inline-flex lg:hidden items-center justify-center border border-slate-800 rounded-sm cursor-pointer"
          >
            <PanelLeftClose className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Main navigation" className="p-5 space-y-8">
          {navigation.map(section => (
            <section key={section.title}>
              <h3 className="mb-4 text-xs font-medium uppercase tracking-widest text-slate-500">{section.title}</h3>

              <ul className="border-l border-slate-300 space-y-1">
                {section.items.map(function(item) { return (
                  <li key={item.label}>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-sm hover:bg-slate-100 transition-colors" >{item.label}</a>
                    ) : (
                      <span className="block px-4 py-2 text-sm text-slate-600">{item.label}</span>
                    )}
                  </li>
                )})}
              </ul>
            </section>
          ))}
        </nav>
      </aside>
    </>
  );
}