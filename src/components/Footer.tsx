const columns = [
  {
    title: 'Company',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Products', href: '#products' },
      { label: 'Documentation', href: '#' },
      { label: 'Support', href: '#contact' },
    ],
  },
  {
    title: 'Technology',
    links: [
      { label: 'React', href: '#' },
      { label: 'Context API', href: '#' },
      { label: 'JavaScript', href: '#' },
    ],
  },
];

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (href === '#') return;
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="border-t border-gray-200 bg-gray-50 dark:border-navy-800 dark:bg-navy-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <a href="#home" className="flex items-center gap-2 text-lg font-bold text-navy-900 dark:text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                <span className="text-sm font-bold">D</span>
              </span>
              DevByte
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-500 dark:text-navy-400">
              Building premium digital experiences with modern technologies, high-performance
              architectures, and user-centric designs.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-navy-900 dark:text-white">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-sm text-navy-500 transition-colors hover:text-brand-600 dark:text-navy-400 dark:hover:text-brand-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-gray-200 pt-6 dark:border-navy-800">
          <p className="text-center text-sm text-navy-500 dark:text-navy-400">
            &copy; {new Date().getFullYear()} DevByte. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
