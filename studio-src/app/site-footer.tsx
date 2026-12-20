import { Lang } from "./language";

export function SiteFooter({ label = "ALTITUDE, LIGHT, MEMORY" }: { label?: string }) {
  return (
    <footer className="site-footer">
      <span>© 2026 HALK</span>
      <span>{label}</span>
      <a href="#top"><Lang zh="返回顶部 ↑" en="BACK TO TOP ↑" /></a>
    </footer>
  );
}
