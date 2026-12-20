import { useEffect, useState } from "react";
import { SiteHeader } from "../site-header";
import { SiteFooter } from "../site-footer";
import { useLanguage, Lang } from "../language";
import { Gallery } from "../gallery";
import { photos, series, type SeriesId } from "../photo-data";
import { PaperList, Walk, AcademicLink } from "../work";

const sections = ["photography","research","design","academic"] as const;
type Discipline = typeof sections[number];
function stateFromURL() {
  const p = new URLSearchParams(location.search);
  const tab = sections.find(x => x === p.get("type")) ?? "photography";
  const photo = photos.find(x => x.id === p.get("photo"));
  const seriesId: "all"|SeriesId = photo?.series ?? series.find(x => x.id === p.get("series"))?.id ?? "all";
  return {tab, seriesId, photoId:photo?.id};
}
export default function IndexPage() {
  const {language} = useLanguage();
  const [view,setView] = useState<ReturnType<typeof stateFromURL>>({tab:"photography",seriesId:"all",photoId:undefined});
  useEffect(()=>{
    const sync = () => setView(stateFromURL()); sync();
    window.addEventListener("popstate",sync);
    return ()=>window.removeEventListener("popstate",sync);
  },[]);
  const select = (tab:Discipline) => {
    if(tab===view.tab)return;
    history.pushState(null,"",tab==="photography"?"/index/":"/index/?type="+tab);
    setView(stateFromURL());
  };
  const labels=language==="zh"?["摄影","论文","设计","学术资料"]:["Photography","Papers","Design","Academic"];
  return <main id="top" className="index-page">
    <SiteHeader/>
    <section className="work-hero page-shell">
      <p className="section-label">HALK / <Lang zh="作品索引" en="WORK INDEX"/></p>
      <h1>INDEX</h1>
      <nav className="work-tabs" aria-label={language==="zh"?"按内容筛选":"Browse by type"}>
        {sections.map((s,i)=><button type="button" key={s} aria-pressed={view.tab===s} onClick={()=>select(s)}>{labels[i]}<span>{[photos.length,"02","01",""][i]}</span></button>)}
      </nav>
    </section>
    {view.tab==="photography" && <Gallery key={view.seriesId+"-"+(view.photoId||"")} initialSeries={view.seriesId} initialPhotoId={view.photoId} heading="PHOTOGRAPHY" eyebrow="HALK / XINJIANG" />}
    {view.tab==="research" && <section className="work-papers page-shell"><PaperList/><AcademicLink section="publications"><Lang zh="论文图集与摘要" en="Figures and abstracts"/></AcademicLink></section>}
    {view.tab==="design" && <Walk/>}
    {view.tab==="academic" && <div className="index-academic page-shell">{[
      ["about","学术主页","Academic profile"],["education","教育经历","Education"],["publications","论文图集","Publications"],["research","研究方向","Research interests"],["projects","精选项目","Selected projects"],["portfolio","作品与平台","Portfolio"],["awards","获奖记录","Awards"],["contact","联系方式","Contact"]
    ].map(([section,zh,en])=><AcademicLink section={section} key={section}><Lang zh={zh} en={en}/></AcademicLink>)}</div>}
    <SiteFooter label="INDEX"/>
  </main>;
}
