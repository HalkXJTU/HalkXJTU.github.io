import { Lang, useLanguage } from "./language";

export const papers = [
  {
    id: "courtyards", year: "2026", journal: "Remote Sensing", volume: "18 (18) · 3067",
    title: "A Multi-Source UAV Framework for Courtyard-Scale Visual–Material Integrity Assessment in Mountain Traditional Villages",
    doi: "10.3390/rs18183067",
    zh: "山地传统村落的院落完整性", en: "Courtyard integrity in mountain villages",
    detail: "结合无人机影像、三维实景模型和点云，评估商洛 9 个传统村落的 749 个院落，分析屋顶材料、色彩与视域的关系。",
    abstract: "Drone imagery, 3D meshes and point clouds reveal how roofing materials, colour and visibility shape the integrity of 749 courtyards in nine villages in Shangluo."
  },
  {
    id: "vulnerability", year: "2025", journal: "Ecological Indicators", volume: "178 · 114105",
    title: "A full-chain assessment and prediction of social-ecological system vulnerability and its driving factors in multi-ethnic regions: Evidence from southwestern Gansu, China",
    doi: "10.1016/j.ecolind.2025.114105",
    zh: "甘肃西南部的社会生态脆弱性", en: "Social–ecological vulnerability in Gansu",
    detail: "从自然、社会、经济、人口和文化五个方面，追踪定西、临夏和甘南在 2000 至 2020 年间的变化，并预测到 2035 年的趋势。",
    abstract: "Five dimensions of vulnerability are tracked in Dingxi, Linxia and Gannan between 2000 and 2020, with projections to 2035."
  }
] as const;

export const walkURL = "https://five-paths-at-iharbour.kkwanfy.chatgpt.site/";

export function Lock() {
  return <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"><rect x="4.5" y="10" width="15" height="11" rx="2.5"/><path d="M7.5 10V7a4.5 4.5 0 119 0v3M12 15v2"/></svg>;
}

export function AcademicLink({section = "", children, className = "work-link"}: {section?:string; children: React.ReactNode; className?:string}) {
  const {language} = useLanguage();
  return <a className={className} href={`/academic/?lang=${language}${section ? "#" + section : ""}`}><Lock/>{children}</a>;
}

export function PaperList({ compact = false }: { compact?:boolean }) {
  return <div className="paper-list">
    {papers.map((paper) => <article className="paper-entry" key={paper.id} id={compact ? undefined : paper.id}>
      <div className="paper-journal"><em>{paper.year}</em><span>{paper.journal}</span>{!compact && <small>{paper.volume}</small>}</div>
      <div className="paper-body">
        <h3>{compact ? <a href={"/research/#" + paper.id}><Lang zh={paper.zh} en={paper.en}/></a> : <a href={"https://doi.org/" + paper.doi} rel="noopener noreferrer" target="_blank" lang="en">{paper.title}</a>}</h3>
        {!compact && <p><Lang zh={paper.detail} en={paper.abstract}/></p>}
      </div>
      <a className="paper-doi" href={"https://doi.org/" + paper.doi} target="_blank" rel="noopener noreferrer" aria-label={"DOI " + paper.doi}>DOI <span aria-hidden="true">↗</span></a>
    </article>)}
  </div>;
}

export function Walk({ full=false }: { full?:boolean }) {
  return <article className={"walk-feature" + (full ? " walk-full" : "")} id="curriculum">
    <a href={full ? walkURL : "/design/"} className="walk-media" aria-label="The Invisible Curriculum" target={full ? "_blank" : undefined} rel={full ? "noopener noreferrer" : undefined}>
      <img src="/media/iharbour.webp" alt="The Invisible Curriculum · Group 17" width="1680" height="1050" loading={full ? "eager" : "lazy"}/>
    </a>
    <div className="walk-text">
      <p className="section-label"><Lang zh="交互建筑设计" en="INTERACTIVE ARCHITECTURE"/>　/　GROUP 17　·　2026</p>
      <h2 lang="en">The Invisible <i>Curriculum</i></h2>
      <p><Lang zh="创新港东坡上，石板路尽头的草地被学生踩出了小径。沿着五条路走，穿过木框、倒计时装置和柳编桥，最后在坡上的长凳坐下。" en="At iHarbour, footsteps continue where the paving ends. Follow five paths through timber frames, a countdown and a woven bridge to a seat on the slope."/></p>
      {full ? <a className="pill-button" href={walkURL} rel="noopener noreferrer" target="_blank"><Lang zh="进入三维漫游" en="Start the 3D walk"/></a>
        : <a className="pill-button" href="/design/"><Lang zh="查看设计" en="Explore the design"/></a>}
    </div>
  </article>;
}
