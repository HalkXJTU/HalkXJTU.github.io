import { createRoot } from "react-dom/client";
import { LanguageProvider } from "./language";
import { PagePath, SiteHeader } from "./site-header";

// A single shared menu lives above both the public gallery and the reader.
// Isolate it from the academic document's original styles, icon fonts and selectors.
function install() {
  if (document.querySelector("halk-navigation")) return;
  const host = document.createElement("halk-navigation");
  if(document.body.classList.contains("gate"))host.className="is-gate-page";
  const shadow=host.attachShadow({mode:"open"});
  const style = document.createElement("link");
  style.rel="stylesheet"; style.href="/studio/menu.css";
  const slot = document.createElement("div");
  slot.hidden=true;
  style.onload=()=>{slot.hidden=false};
  style.onerror=()=>{slot.hidden=false};
  shadow.append(style,slot);
  document.body.prepend(host);
  const root=createRoot(slot);
  const render=()=>{
    const lang = document.documentElement.lang.split("-")[0] || "zh";
    if (lang === "zh" || lang === "en") {
      try { localStorage.setItem("halk-language", lang); } catch { /* Optional. */ }
    }
    root.render(<LanguageProvider embedded><PagePath.Provider value="/academic/"><SiteHeader embedded locale={lang}/></PagePath.Provider></LanguageProvider>);
  };
  render();
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install,{once:true});else install();
