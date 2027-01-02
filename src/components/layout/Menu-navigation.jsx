const navigation = [
  {
    title: 'Getting started',
    items: [
      { label: 'Introduction' },
      { label: 'Installation' },
    ]
  },
  {
    title: 'Explore',
    items: [
      { label: 'Browse flags' },
      { label: 'Flag ratio' },
      { label: 'Types of flags' },
      { label: 'Custom sizing' },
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

export default function MenuNavigation() {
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
                    ) : (
                      <span className="block px-4 py-2 text-sm text-slate-600">{item.label}</span>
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