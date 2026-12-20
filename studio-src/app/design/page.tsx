import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";
import { Lang } from "../language";
import { Walk, AcademicLink } from "../work";

export default function DesignPage() {
  return <main id="top" className="design-page">
    <SiteHeader/>
    <section className="work-hero page-shell" id="overview">
      <p className="section-label">HALK / <Lang zh="设计" en="DESIGN"/></p>
      <h1>DESIGN</h1>
      <div><span><Lang zh="建筑、场地与交互体验" en="Architecture, landscape and interaction"/></span><em>iHarbour · 2026</em></div>
    </section>
    <Walk full/>
    <section className="work-paths page-shell" id="process">
      <p className="section-label"><Lang zh="场地与路径" en="SITE AND PATHS"/></p>
      <div><h2><Lang zh="五条路，一座坡。" en="Five paths, one hill."/></h2>
      <p><Lang zh="两只木框只在某一步对齐。交图的截止时间越来越近，夯土墙之间的间距也越来越窄。小组用这些装置，把期待、压力、选择、联结和重来的经历放进校园日常。" en="Two timber frames align for a single step. As the deadline approaches, the gaps between the earth walls narrow. Group 17 explored expectation, pressure, choice, connection and starting again through a campus walk."/></p>
      <AcademicLink section="portfolio"><Lang zh="查看其他作品与平台" en="More work and platforms"/></AcademicLink></div>
    </section>
    <SiteFooter label="DESIGN"/>
  </main>;
}
