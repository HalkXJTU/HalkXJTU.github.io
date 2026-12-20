"use client";

import { useEffect, useState, createContext, useContext } from "react";
import { AmbientControl } from "./ambient-control";
import { useLanguage, type Language } from "./language";

export const PagePath = createContext("/");

type Localized = { en: string; zh: string };
type MenuLink = { label: Localized; href: string; meta?: Localized };
type MenuGroup = { label: Localized; links: readonly MenuLink[] };
type MenuItem = { id: string; label: Localized; href: string; groups: readonly MenuGroup[] };

const l = (en: string, zh: string): Localized => ({ en, zh });

const menuItems: readonly MenuItem[] = [
  {
    id: "photography", label: l("PHOTOGRAPHY", "摄影"), href: "/photography/",
    groups: [
      { label: l("EXPLORE PHOTOGRAPHY", "探索摄影"), links: [
        { label: l("Overview", "摄影总览"), href: "/photography/" },
        { label: l("Travel Photography", "旅行摄影"), href: "/photography/#travel", meta: l("05 SERIES", "05 个系列") },
        { label: l("Photography Index", "摄影索引"), href: "/index/", meta: l("94 FRAMES", "94 幅作品") },
      ] },
      { label: l("TRAVEL SERIES", "旅行系列"), links: [
        { label: l("Pamir 5100", "帕米尔 5100"), href: "/photography/travel/pamir-5100/" },
        { label: l("White Sand, Blue Silence", "白沙湖·蓝色寂静"), href: "/photography/travel/white-sand-blue-silence/" },
        { label: l("Old City Afterglow", "喀什古城·暮色"), href: "/photography/travel/old-city-afterglow/" },
        { label: l("Heavenly Lake", "天山天池"), href: "/photography/travel/heavenly-lake/" },
        { label: l("Ahe Road", "阿禾公路"), href: "/photography/travel/ahe-road/" },
      ] },
    ],
  },
  {
    id: "academic", label: l("ACADEMIC", "学术"), href: "/academic/",
    groups: [
      { label: l("PROFILE", "学术主页"), links: [
        { label: l("Overview", "关于我"), href: "/academic/#about" },
        { label: l("News", "动态"), href: "/academic/#news" },
        { label: l("Education", "教育经历"), href: "/academic/#education" },
        { label: l("Awards", "获奖记录"), href: "/academic/#awards" },
      ] },
      { label: l("WORK", "学术成果"), links: [
        { label: l("Publications", "论文与图集"), href: "/academic/#publications" },
        { label: l("Research interests", "研究方向"), href: "/academic/#research" },
        { label: l("Selected projects", "精选项目"), href: "/academic/#projects" },
        { label: l("Work & platforms", "作品与平台"), href: "/academic/#portfolio" },
      ] },
    ],
  },
  {
    id: "research", label: l("RESEARCH", "研究"), href: "/research/",
    groups: [
      { label: l("RESEARCH", "研究总览"), links: [
        { label: l("Published articles", "已发表论文"), href: "/research/#papers" },
        { label: l("Projects", "研究项目"), href: "/research/#projects" },
        { label: l("Experience", "研究经历"), href: "/research/#experience" },
      ] },
      { label: l("PUBLICATIONS", "代表论文"), links: [
        { label: l("Courtyard integrity", "传统村落院落完整性"), href: "/research/#courtyards", meta: l("2026", "2026") },
        { label: l("Social–ecological vulnerability", "社会生态脆弱性"), href: "/research/#vulnerability", meta: l("2025", "2025") },
      ] },
    ],
  },
  {
    id: "design", label: l("DESIGN", "设计"), href: "/design/",
    groups: [
      { label: l("SELECTED DESIGN", "设计作品"), links: [
        { label: l("The Invisible Curriculum", "The Invisible Curriculum"), href: "/design/#curriculum" },
        { label: l("Site & paths", "场地与路径"), href: "/design/#process" },
      ] },
      { label: l("EXPERIENCE", "体验"), links: [
        { label: l("3D campus walk", "校园三维漫游"), href: "https://five-paths-at-iharbour.kkwanfy.chatgpt.site/", meta: l("Group 17", "Group 17") },
        { label: l("Work & platforms", "作品与平台"), href: "/academic/#portfolio" },
      ] },
    ],
  },
  {
    id: "index", label: l("INDEX", "索引"), href: "/index/",
    groups: [
      { label: l("BY DISCIPLINE", "按内容查看"), links: [
        { label: l("Photographs", "摄影作品"), href: "/index/", meta: l("94", "94") },
        { label: l("Papers", "论文"), href: "/index/?type=research", meta: l("02", "02") },
        { label: l("Design", "设计"), href: "/index/?type=design", meta: l("01", "01") },
        { label: l("Academic", "学术资料"), href: "/index/?type=academic" },
      ] },
      { label: l("BY LOCATION", "按地点查看"), links: [
        { label: l("Pamir Plateau", "帕米尔高原"), href: "/index/?series=pamir" },
        { label: l("White Sand Lake", "白沙湖"), href: "/index/?series=baisha" },
        { label: l("Kashgar", "喀什古城"), href: "/index/?series=kashgar" },
        { label: l("Heavenly Lake", "天山天池"), href: "/index/?series=tianchi" },
        { label: l("Ahe Road", "阿禾公路"), href: "/index/?series=ahe" },
      ] },
    ],
  },
  {
    id: "about", label: l("ABOUT", "关于"), href: "/about/",
    groups: [
      { label: l("PROFILE", "个人档案"), links: [
        { label: l("About HALK", "关于 HALK"), href: "/about/" },
        { label: l("Academic profile", "学术主页"), href: "/academic/" },
        { label: l("Selected projects", "精选项目"), href: "/academic/#projects" },
      ] },
      { label: l("CONNECT", "联系"), links: [
        { label: l("Contact", "联系方式"), href: "/contact/" },
        { label: l("ORCID", "ORCID"), href: "https://orcid.org/0009-0009-9396-4258" },
        { label: l("Email", "发送邮件"), href: "mailto:hao1.jing@mail.polimi.it" },
      ] },
    ],
  },
] as const;

const italian: Record<string,string> = {
 "PHOTOGRAPHY":"FOTOGRAFIA", "ACADEMIC":"PROFILO", "RESEARCH":"RICERCA", "DESIGN":"DESIGN", "INDEX":"INDICE", "ABOUT":"INFO",
 "PROFILE":"PROFILO", "WORK":"LAVORI", "Overview":"Profilo", "News":"Novità", "Education":"Formazione", "Awards":"Premi", "Publications":"Pubblicazioni",
 "Research interests":"Interessi di ricerca", "Selected projects":"Progetti selezionati", "Work & platforms":"Lavori e piattaforme",
 "EXPLORE PHOTOGRAPHY":"FOTOGRAFIA", "Travel Photography":"Fotografia di viaggio", "Photography Index":"Indice fotografico", "TRAVEL SERIES":"SERIE DI VIAGGIO",
 "Published articles":"Articoli pubblicati", "Projects":"Progetti", "Experience":"Esperienze", "PUBLICATIONS":"PUBBLICAZIONI",
 "Courtyard integrity":"Integrità dei cortili", "Social–ecological vulnerability":"Vulnerabilità socio-ecologica", "SELECTED DESIGN":"PROGETTI", "Site & paths":"Luogo e percorsi",
 "EXPERIENCE":"ESPERIENZA", "3D campus walk":"Passeggiata in 3D", "BY DISCIPLINE":"PER CATEGORIA", "Photographs":"Fotografie", "Papers":"Articoli", "Academic":"Profilo accademico",
 "BY LOCATION":"PER LUOGO", "About HALK":"Chi sono", "Academic profile":"Profilo accademico", "CONNECT":"CONTATTI", "Contact":"Contatti", "Email":"Scrivimi", "05 SERIES":"05 SERIE","94 FRAMES":"94 FOTO"
};

export function SiteHeader({embedded = false, locale}: { embedded?:boolean; locale?:string }) {
  const pathname = useContext(PagePath);
  const { language, setLanguage } = useLanguage();
  const activeLanguage = locale === "it" ? "en" : locale === "en" || locale === "zh" ? locale : language;
  const text = (value: Localized, lang: Language) => locale === "it" ? (italian[value.en] || value.en) : value[lang];
  const pathWithoutLanguage = pathname.replace(/\/$/, "") || "/";
  const hrefFor = (href: string) => {
    if (!href.startsWith("/academic/")) return href;
    const hash = href.split("#")[1];
    const target = hash ? "#" + hash : "";
    if (embedded && document.body.classList.contains("gate")) return "/academic/?lang=" + (locale || language) + target;
    if (embedded && !location.pathname.endsWith("legacy.html")) return target || "#about";
    return "/academic/?lang=" + (locale || language) + target;
  };
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  const changeLanguage = (next: Language) => setLanguage(next);

  const activeMenu = menuItems.find((item) => item.id === openMenu);
  const activeIndex = activeMenu ? menuItems.findIndex((item) => item.id === activeMenu.id) + 1 : 1;
  const startsOnLightSurface = pathWithoutLanguage === "/about" || pathWithoutLanguage === "/contact";

  return (
    <header className={`site-header ${embedded ? "is-embedded" : ""} ${startsOnLightSurface ? "site-header--on-light" : ""} ${scrolled || openMenu || mobileOpen ? "is-scrolled" : ""}`} onMouseLeave={() => setOpenMenu(null)} onBlur={e=>{ if(!e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null); }} onClick={e=>{if ((e.target as Element).closest("a")) {setMobileOpen(false); setOpenMenu(null);}}}>
      <div className="header-bar">
        <span className="header-spacer" aria-hidden="true" />
        <div className="header-core">
          <a className="brand" href="/" aria-label={activeLanguage === "zh" ? "返回 HALK 首页" : "Return to HALK home"}>
            <span className="brand-mark">H</span><span className="brand-name">HALK</span>
          </a>
          <nav className="global-nav" aria-label={activeLanguage === "zh" ? "全站一级目录" : "Primary navigation"}>
            {menuItems.map((item) => (
              <div className="global-nav-item" key={item.id} onMouseEnter={() => setOpenMenu(item.id)}>
                <a className={pathname.startsWith(item.href) ? "is-active" : ""} aria-current={pathname.startsWith(item.href) ? "page" : undefined} href={hrefFor(item.href)} onFocus={() => setOpenMenu(item.id)} onKeyDown={e=>{if(e.key==="ArrowDown"){e.preventDefault();setOpenMenu(item.id);const host=e.currentTarget.closest("header");requestAnimationFrame(()=>host?.querySelector<HTMLAnchorElement>(".mega-menu-group a")?.focus());}}} aria-expanded={openMenu === item.id}>
                  {text(item.label, activeLanguage)}
                </a>
              </div>
            ))}
          </nav>
        </div>

        <div className="header-actions">
          <a className="contact-link" href="/contact/">{activeLanguage === "zh" ? "联系" : locale==="it" ? "CONTATTI" : "CONTACT"}</a>
          {!embedded && <AmbientControl />}
          <button className={`mobile-menu-toggle ${mobileOpen ? "is-open" : ""}`} type="button" aria-label={mobileOpen ? (activeLanguage === "zh" ? "关闭目录" : locale==="it" ? "Chiudi menu" : "Close menu") : (activeLanguage === "zh" ? "打开目录" : locale==="it" ? "Apri menu" : "Open menu")} aria-expanded={mobileOpen} onClick={() => setMobileOpen((value) => !value)}><i /><i /></button>
          {!embedded && <div className="language-switch" role="group" aria-label={activeLanguage === "zh" ? "网站语言" : "Site language"}>
            <button className={activeLanguage === "zh" ? "is-active" : ""} type="button" onClick={() => changeLanguage("zh")} aria-pressed={activeLanguage === "zh"}>中</button>
            <span aria-hidden="true">/</span>
            <button className={activeLanguage === "en" ? "is-active" : ""} type="button" onClick={() => changeLanguage("en")} aria-pressed={activeLanguage === "en"}>EN</button>
          </div>}
        </div>
      </div>

      <div className={`mega-menu ${activeMenu ? "is-open" : ""}`} aria-hidden={!activeMenu}>
        {activeMenu && <div className="mega-menu-inner">
          <div className="mega-menu-title"><span>{String(activeIndex).padStart(2, "0")} / {activeLanguage === "zh" ? "全站目录" : locale==="it" ? "INDICE GENERALE" : "GLOBAL DIRECTORY"}</span><a href={hrefFor(activeMenu.href)}>{text(activeMenu.label, activeLanguage)}<b>↗</b></a></div>
          {activeMenu.groups.map((group) => <div className="mega-menu-group" key={group.label.en}>
            <p>{text(group.label, activeLanguage)}</p>
            {group.links.map((link) => <a href={hrefFor(link.href)} key={`${group.label.en}-${link.label.en}`}><span>{text(link.label, activeLanguage)}</span>{link.meta && <small>{text(link.meta, activeLanguage)}</small>}</a>)}
          </div>)}
        </div>}
      </div>

      <div className={`mobile-menu ${mobileOpen ? "is-open" : ""}`} aria-hidden={!mobileOpen}>
        <div className="mobile-menu-scroll">
          {menuItems.map((item, index) => <details key={item.id}>
            <summary><span>0{index + 1}</span>{text(item.label, activeLanguage)}</summary>
            <a className="mobile-overview" href={hrefFor(item.href)}>{activeLanguage === "zh" ? "查看总览" : locale==="it" ? "PANORAMICA" : "OVERVIEW"} ↗</a>
            {item.groups.map((group) => <div className="mobile-menu-group" key={group.label.en}>
              <p>{text(group.label, activeLanguage)}</p>
              {group.links.map((link) => <a href={hrefFor(link.href)} key={link.label.en}>{text(link.label, activeLanguage)}<small>{link.meta ? text(link.meta, activeLanguage) : ""}</small></a>)}
            </div>)}
          </details>)}
          <a className="mobile-contact" href="/contact/">{activeLanguage === "zh" ? "联系 HALK" : locale==="it" ? "CONTATTA HALK" : "CONTACT HALK"} ↗</a>
        </div>
      </div>
    </header>
  );
}
