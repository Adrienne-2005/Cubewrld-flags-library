import { NavLink } from 'react-router';
import { paths } from '../../routes/paths.js';

const navigation = [
  {
    title: 'Getting started',
    items: [
      { label: 'Introduction', to: paths.introduction },
      { label: 'Installation', to: paths.installation }
    ]
  },
  {
    title: 'Explore',
    items: [
      { label: 'Browse flags', to: paths.browseFlags },
      { label: 'Flag ratio', to: paths.flagRatio },
      { label: 'Types of flags', to: paths.typesOfFlags },
      { label: 'Custom sizing', to: paths.customSizing }
    ]
  },
  {
    title: 'Project',
    items: [
      { label: 'About', to: paths.about },
      { label: 'Changelog', to: paths.changelog },
      { label: 'License', to: paths.license },
      { label: 'Flag attribution', to: paths.flagAttribution }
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

export default function MenuNavigation({ onNavigate }) {
  return (
    <nav aria-label="Main navigation" className="p-5 space-y-8">
      {navigation.map(function (section) {
        return (
          <section key={section.title}>
            <h3 className="mb-4 text-xs font-medium uppercase tracking-widest text-slate-500">{section.title}</h3>

            <ul className="border-l border-slate-300 space-y-1">
              {section.items.map(function (item) {
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-sm hover:bg-slate-100 transition-colors" >{item.label}</a>
                    ) : item.to ? (
                      <NavLink to={item.to} end onClick={onNavigate}
                        className={function ({ isActive }) {
                          return `block px-4 py-2 text-sm rounded-r-md transition-colors duration-200 ${isActive
                            ? 'bg-slate-100 text-slate-900 font-medium'
                            : 'text-slate-600 hover:bg-slate-100'
                            }`;
                        }}
                      >
                        {item.label}
                      </NavLink>
                    ) : (
                      <span className="block px-4 py-2 text-sm text-slate-600">
                        {item.label}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        );
      })}
    </nav>
  )
}