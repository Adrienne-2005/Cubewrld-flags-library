import { useState, useEffect, useRef } from 'react';

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(function () {
    if (!isOpen) return;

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
      menuButton?.focus();
    };
  }, [isOpen]);
  return (
    <>
      <button
        type="button" ref={menuButtonRef} onClick={() => setIsOpen(true)} aria-expanded={isOpen} aria-controls="menu-drawer" aria-label="Open menu"
        className="h-10 w-10 inline-flex items-center justify-center border rounded-sm p-2 mx-2 font-bold cursor-pointer"
      >
        <i className="fa-solid fa-bars" aria-hidden="true" />
      </button>

      <div
        className={`fixed inset-0 z-55 bg-black/40 transition-opacity duration-300 motion-reduce:transition-none ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsOpen(false)} aria-hidden="true"
      />

      <aside
        id="menu-drawer" aria-labelledby="menu-title" inert={!isOpen} ref={drawerRef}
        className={`fixed top-0 left-0 z-60 h-dvh w-[clamp(240px,50vw,320px)] max-w-[80vw] bg-white border-r border-slate-800 shadow-lg overflow-y-auto transition-transform duration-300 ease-in-out motion-reduce:transition-none ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-200">
          <h2 id="menu-title" className="text-xl font-medium">Menu</h2>

          <button
            type="button" ref={closeButtonRef} onClick={() => setIsOpen(false)} aria-label="Close menu"
            className="size-10 inline-flex items-center justify-center border border-slate-800 rounded-sm cursor-pointer"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </div>

        <nav className="p-3 space-y-1">
          <p className="px-3 py-2 rounded-md hover:bg-slate-100 cursor-pointer transition-colors duration-150">Item 1</p>

          <details className="group/parent">
            <summary className="flex items-center justify-between cursor-pointer list-none [&::-webkit-details-marker]:hidden px-3 py-2 rounded-md hover:bg-slate-100 transition-colors duration-150">
              <span>Parent</span>
              <i className="fa-solid fa-chevron-right text-xs transition-transform duration-100 motion-reduce:transition-none group-open/parent:rotate-90" aria-hidden="true" />
            </summary>

            <div className="pl-5 space-y-1 pt-1 group-open/parent:animate-fade-down animate-duration-100 animate-ease-out motion-reduce:animate-none">
              <p className="px-3 py-2 rounded-md hover:bg-slate-100">Submenu 1</p>
              <p className="px-3 py-2 rounded-md hover:bg-slate-100">Submenu 2</p>

              <details className="group/nested">
                <summary className="flex items-center justify-between cursor-pointer list-none [&::-webkit-details-marker]:hidden px-3 py-2 rounded-md hover:bg-slate-100">
                  <span>Parent</span>
                  <i className="fa-solid fa-chevron-right text-xs transition-transform duration-100 motion-reduce:transition-none group-open/nested:rotate-90" aria-hidden="true" />
                </summary>

                <div className="pl-4 space-y-1 group-open/nested:animate-fade-down animate-duration-100 animate-ease-out motion-reduce:animate-none">
                  <p className="px-3 py-2 rounded-md hover:bg-slate-100">Submenu 1</p>

                  <p className="px-3 py-2 rounded-md hover:bg-slate-100">Submenu 2</p>
                </div>
              </details>
            </div>
          </details>
        </nav>
      </aside>
    </>
  );
}