import { useState, useEffect } from 'react';
import { Dialog } from 'radix-ui';
import { PanelLeftClose } from 'lucide-react';
import MenuNavigation from './Menu-navigation.jsx';

export default function Menu({ isOpen, setIsOpen, menuButtonRef }) {
  const [isDesktop, setIsDesktop] = useState(function () {
    return window.matchMedia('(min-width: 1024px)').matches;
  });

  useEffect(function () {
    const media = window.matchMedia('(min-width: 1024px)');

    function update(event) {
      setIsDesktop(event.matches);

      if (event.matches) {
        setIsOpen(false);
      }
    }

    media.addEventListener('change', update);

    return function () {
      media.removeEventListener('change', update);
    };
  }, [setIsOpen]);

  if (isDesktop) {
    return (
      <aside
        id="menu-drawer"
        className="sticky top-16 h-[calc(100dvh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-slate-300 bg-white"
      >
        <div className="p-5 border-b border-slate-200">
          <h2 className="text-xl font-medium text-slate-800">Menu</h2>
        </div>

        <MenuNavigation />
      </aside>
    );
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="menu-overlay fixed inset-0 z-55 bg-black/40" />

        <Dialog.Content
          id="menu-drawer"
          aria-describedby={undefined}
          className="menu-drawer fixed top-0 left-0 z-60 h-dvh w-[clamp(240px,50vw,320px)] max-w-[80vw] overflow-y-auto border-r border-slate-300 bg-white outline-none"
          onCloseAutoFocus={function (event) {
            event.preventDefault();

            if (!window.matchMedia('(min-width: 1024px)').matches) {
              menuButtonRef.current?.focus({ preventScroll: true });
            }
          }}
        >
          <div className="flex items-center justify-between p-5 border-b border-slate-200">
            <Dialog.Title className="text-xl font-medium text-slate-800">
              Menu
            </Dialog.Title>

            <Dialog.Close className="btn btn-square size-10 min-h-0 border-base-300 bg-base-200 shadow-none" aria-label="Close menu">
              <PanelLeftClose className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>

          <MenuNavigation />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}