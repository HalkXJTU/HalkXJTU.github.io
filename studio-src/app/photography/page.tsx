import { Gallery } from "../gallery";
import { LocalNav } from "../local-nav";
import { photos, series } from "../photo-data";
import { ResponsiveImage } from "../responsive-image";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { Lang } from "../language";


const heroSeries = series.find((item) => item.id === "pamir") ?? series[0];
const hero = photos.find((photo) => photo.id === heroSeries.coverId) ?? photos[0];
const selectedIds = series.flatMap((item) => item.featuredIds.slice(0, 2));

export default function PhotographyPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="discipline-hero discipline-hero--photo" id="overview">
        <ResponsiveImage photo={hero} sizes="(max-aspect-ratio: 3/2) 150svh, 100vw" loading="eager" priority />
        <span className="discipline-hero-shade" />
        <div className="discipline-hero-copy">
          <p>HALK / DISCIPLINE 01</p>
          <h1>PHOTOGRAPHY</h1>
          <span><Lang zh="旅行、地景与光线留下的视觉档案。" en="A visual archive of travel, landscape and light." /></span>
        </div>
      </section>

      <LocalNav title="PHOTOGRAPHY" links={[
        { label: "OVERVIEW", href: "#overview" },
        { label: "TRAVEL", href: "#travel" },
        { label: "SELECTED", href: "#gallery" },
        { label: "INDEX", href: "/index/" },
      ]} />

      <section className="discipline-intro page-shell">
        <p className="section-label"><Lang zh="观看方式" en="THE PRACTICE" /></p>
        <h2><Lang zh={<>不按日期排列。<br /><i>由光线记住。</i></>} en={<>Not ordered by date.<br /><i>Remembered by light.</i></>} /></h2>
        <p><Lang zh="从雪山到古城，再到草原上的村落。每个地点是一章，照片按空间、色彩和光线排列。" en="Each place becomes its own chapter. The photographs form a narrative through space, color and visual rhythm rather than chronology." /></p>
      </section>

      <section className="travel-series page-shell" id="travel">
        <div className="module-heading">
          <div><p className="section-label"><Lang zh="旅行 / 05 个系列" en="TRAVEL / 05 SERIES" /></p><h2><Lang zh="按地点探索。" en="Explore by place." /></h2></div>
          <span>{photos.length} <Lang zh="幅摄影作品" en="PHOTOGRAPHS" /></span>
        </div>
        <div className="series-tiles">
          {series.map((item, index) => {
            const cover = photos.find((photo) => photo.id === item.coverId) ?? photos[0];
            return (
              <a className="series-tile" href={`/photography/travel/${item.slug}/`} key={item.id}>
                <span className="series-tile-media"><ResponsiveImage photo={cover} sizes="(max-width: 800px) 100vw, 50vw" /></span>
                <span className="series-tile-copy"><small>0{index + 1} / {item.count} <Lang zh="幅作品" en="FRAMES" /></small><strong>{item.name}</strong><span>{item.zhName}</span></span>
                <i>↗</i>
              </a>
            );
          })}
        </div>
      </section>

      <Gallery photoIds={selectedIds} showFilters={false} heading="SELECTED FRAMES" eyebrow="A SHORTER EDIT" />


      <SiteFooter label="PHOTOGRAPHY" />
    </main>
  );
}
