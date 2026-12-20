import { LanguageProvider } from "./language";
import { PagePath } from "./site-header";
import { PortfolioApp } from "./portfolio-app";
import { SeriesView } from "./series-view";
import { series } from "./photo-data";
import Photography from "./photography/page";
import Research from "./research/page";
import Design from "./design/page";
import Directory from "./index/page";
import About from "./about/page";
import Contact from "./contact/page";

export const routes = [
  {path:"/", title:"HALK — Altitude, Light, Memory", component: PortfolioApp},
  {path:"/photography/",title:"Photography — HALK",component: Photography},
  {path:"/research/",title:"Research — HALK",component: Research},
  {path:"/design/",title:"Design — HALK",component: Design},
  {path:"/index/",title:"Index — HALK",component: Directory},
  {path:"/about/",title:"Hao Jing — HALK",component: About},
  {path:"/contact/",title:"Contact — HALK",component: Contact},
  ...series.map(item=>({path:"/photography/travel/"+item.slug+"/", title:item.name+" — HALK",component:()=> <SeriesView current={item}/>}))
];
export function App({path}:{path:string}) {
  const route = routes.find(entry=>entry.path===path);
  if(!route) throw Error("Unknown page " + path);
  const Page=route.component;
  return <LanguageProvider><PagePath.Provider value={path}><Page/></PagePath.Provider></LanguageProvider>;
}
