import { SiteHeader } from "../site-header";
import { Lang } from "../language";
import { SiteFooter } from "../site-footer";
import { AcademicLink, PaperList } from "../work";
import { LocalNav } from "../local-nav";

export default function ResearchPage() {
  return <main id="top" className="research-page">
    <SiteHeader/>
    <section className="work-hero page-shell" id="overview">
      <p className="section-label">HALK / <Lang zh="研究" en="RESEARCH"/></p>
      <h1>RESEARCH</h1>
      <div><span><Lang zh="从山地村落的一片屋顶，到甘肃西南部的县域变化。" en="From individual roofs in mountain villages to changing counties in southwestern Gansu."/></span><em>2025 — 2026</em></div>
    </section>
    <LocalNav title="RESEARCH" links={[{label:"PAPERS",href:"#papers"},{label:"PROJECTS",href:"#projects"},{label:"EXPERIENCE",href:"#experience"}]}/>
    <section className="work-papers page-shell" id="papers">
      <p className="section-label"><Lang zh="期刊论文" en="JOURNAL ARTICLES"/> / 02</p><PaperList/>
      <AcademicLink section="publications"><Lang zh="查看论文图集与摘要" en="View figures and abstracts"/></AcademicLink>
    </section>
    <section className="work-paths page-shell" id="projects">
      <p className="section-label"><Lang zh="研究项目" en="PROJECTS"/></p>
      <div><h2><Lang zh="从航测到数字孪生" en="From aerial surveys to digital twins"/></h2>
      <p><Lang zh="将航拍影像和点云转换成三维场景，在同一处村落里对比建筑形态、可见范围和灾害情景。" en="Aerial imagery and point clouds become 3D scenes for comparing building forms, visibility and disaster scenarios."/></p>
      <AcademicLink section="projects"><Lang zh="查看精选项目" en="View selected projects"/></AcademicLink></div>
    </section>
    <section className="work-paths page-shell" id="experience">
      <p className="section-label"><Lang zh="研究经历" en="RESEARCH EXPERIENCE"/></p>
      <div><h2><Lang zh="中意遗产保护与再生联合实验室" en="Sino–Italian Joint Laboratory for Heritage Conservation and Regeneration"/></h2>
      <AcademicLink section="research"><Lang zh="查看研究方向" en="View research interests"/></AcademicLink></div>
    </section>
    <SiteFooter label="RESEARCH"/>
  </main>;
}
