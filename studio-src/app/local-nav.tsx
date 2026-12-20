type LocalLink = { label: string; href: string };

export function LocalNav({ title, links }: { title: string; links: readonly LocalLink[] }) {
  return (
    <nav className="local-nav" aria-label={`${title} 页面目录`}>
      <strong>{title}</strong>
      <div>
        {links.map((link) => <a href={link.href} key={link.label}>{link.label}</a>)}
      </div>
    </nav>
  );
}
