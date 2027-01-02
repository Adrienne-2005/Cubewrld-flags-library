import { useState, useRef, useEffect, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Tooltip as RadixTooltip } from 'radix-ui';

import Nav from './Nav.jsx';
import Menu from './Menu.jsx';
import Footer from './Footer.jsx';

export default function DocumentationLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(function () {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return (
    <RadixTooltip.Provider
      delayDuration={150}
      disableHoverableContent
    >
      <Nav
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        menuButtonRef={menuButtonRef}
      />

      <div className="flex min-h-dvh w-full">
        <Menu
          isOpen={isMenuOpen}
          setIsOpen={setIsMenuOpen}
          menuButtonRef={menuButtonRef}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <Suspense fallback={<p role="status">Loading...</p>}>
            <Outlet />
          </Suspense>
          <Footer />
        </div>
      </div>
    </RadixTooltip.Provider>
  );
}