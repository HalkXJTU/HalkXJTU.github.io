import { Gallery } from "./gallery";
import { LocalNav } from "./local-nav";
import { photos, series, type PhotoSeries } from "./photo-data";
import { ResponsiveImage } from "./responsive-image";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { Lang } from "./language";

const descriptionsEn = {
  pamir: "Wind crosses the frontier as snowlines and flags write the journey into altitude.",
  baisha: "The lake holds the wind still while the mountains remain silent in the distance.",
  kashgar: "Warm light travels along brick walls and alleys as the city continues into the night.",
  tianchi: "The path moves from forest to water while light deepens slowly across the valley.",
  ahe: "The road crosses pasture, cattle and villages as distance unfolds beyond the window.",
} as const;

export function SeriesView({ current }: { current: PhotoSeries }) {
  const cover = photos.find((photo) => photo.id === current.coverId) ?? photos[0];
  const index = series.findIndex((item) => item.id === current.id);
  const next = series[(index + 1) % series.length];
  const nextCover = photos.find((photo) => photo.id === next.coverId) ?? photos[0];

  return (
    <main id="top">
      <SiteHeader />
      <section className="series-hero" id="overview">
        <div className="series-hero-image"><ResponsiveImage photo={cover} sizes="(max-aspect-ratio: 3/2) 150svh, 100vw" loading="eager" priority /></div>
        <div className="series-hero-overlay" />
        <div className="series-hero-copy">
          <p>{current.eyebrow}</p>
          <h1>{current.name}</h1>
          <div><span><Lang zh={current.zhName} en={current.location} /></span><span><Lang zh={current.description} en={descriptionsEn[current.id]} /></span></div>
        </div>
        <span className="series-hero-number">0{index + 1}</span>
      </section>

      <LocalNav title={current.name} links={[
        { label: "OVERVIEW", href: "#overview" },
        { label: "SEQUENCE", href: "#gallery" },
        { label: "DETAILS", href: "#details" },
      ]} />

      <section className="series-intro page-shell" id="details">
        <p className="section-label">TRAVEL PHOTOGRAPHY / {String(index + 1).padStart(2, "0")}</p>
        <div>
          <h2><Lang zh={current.zhName} en={current.name} /></h2>
          <p><Lang zh={current.description} en={descriptionsEn[current.id]} /></p>
        </div>
        <dl>
          <div><dt><Lang zh="地点" en="LOCATION" /></dt><dd>{current.location}</dd></div>
          <div><dt><Lang zh="序列" en="SEQUENCE" /></dt><dd>{current.featuredIds.length} <Lang zh="幅精选" en="SELECTED" /> / {current.count} <Lang zh="幅全部" en="TOTAL" /></dd></div>
          <div><dt><Lang zh="相机" en="CAMERA" /></dt><dd>Canon EOS 5D Mark III</dd></div>
        </dl>
      </section>

      <Gallery photoIds={current.featuredIds} showFilters={false} heading="THE SEQUENCE" eyebrow="CURATED STORY" />

      <section className="complete-series page-shell">
        <div><p className="section-label"><Lang zh="完整系列" en="COMPLETE SERIES" /></p><h2><Lang zh={<>继续浏览全部<br />{current.count} 幅作品。</>} en={<>Continue through all<br />{current.count} frames.</>} /></h2></div>
        <a className="pill-button" href={`/index/?series=${current.id}`}><Lang zh="查看完整系列" en="View complete series" /></a>
      </section>

      <section className="next-series">
        <a href={`/photography/travel/${next.slug}/`}>
          <ResponsiveImage photo={nextCover} sizes="100vw" />
          <span className="next-series-shade" />
          <span className="next-series-copy"><small><Lang zh="下一个系列" en="NEXT SERIES" /></small><strong>{next.name}</strong><i>›</i></span>
        </a>
      </section>
      <SiteFooter label={current.name} />
    </main>
  );
}
