"use client";

import { useEffect } from "react";
import { AcademicLink, PaperList, Walk } from "./work";
import { photos, series } from "./photo-data";
import { ResponsiveImage } from "./responsive-image";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { useLanguage } from "./language";

const coverFor = (seriesId: string) => {
  const current = series.find((item) => item.id === seriesId) ?? series[0];
  return photos.find((photo) => photo.id === current.coverId) ?? photos[0];
};

const hero = coverFor("baisha");

const featuredSeries = series.find((item) => item.id === "ahe") ?? series[0];
const featuredImage = photos.find((photo) => photo.id === featuredSeries.coverId) ?? photos[0];

export function PortfolioApp() {
  const { language } = useLanguage();
  const t = (zh: string, en: string) => language === "zh" ? zh : en;

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      document.documentElement.style.setProperty("--scroll-y", `${window.scrollY}px`);
      document.documentElement.style.setProperty("--scroll-progress", String(window.scrollY / max));
      frame = 0;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-home-reveal]"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = reduceMotion ? null : new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add("is-visible");
          observer?.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10%", threshold: 0.08 });

    revealItems.forEach((item) => reduceMotion ? item.classList.add("is-visible") : observer?.observe(item));
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main id="top">
      <SiteHeader />
      <div className="scroll-progress" aria-hidden="true" />

      <section className="home-hero home-hero--multidisciplinary" aria-labelledby="hero-title">
        <div className="home-hero-media" aria-hidden="true"><ResponsiveImage photo={hero} sizes="(max-aspect-ratio: 3/2) 150svh, 100vw" loading="eager" priority /></div>
        <div className="home-hero-shade" />
        <div className="home-hero-copy">
          <p>{t("荆昊　 /　建筑学 · GeoAI · 摄影", "HAO JING　/　ARCHITECTURE · GEOAI · PHOTOGRAPHY")}</p>
          <h1 id="hero-title">ALTITUDE,<br /><i>LIGHT, MEMORY</i></h1>
          <span>{t("从山地村落到城市街巷。", "From mountain villages to city streets.")}</span>
          <div className="hero-actions">
            <a className="pill-button pill-button--light" href="/photography/">{t("浏览摄影", "View photography")}</a>
            <AcademicLink className="hero-academic">{t("学术主页","Academic profile")}</AcademicLink>
          </div>
        </div>
        <div className="home-hero-meta"><span>{t("建筑学本科 · 2023—2028", "ARCHITECTURE UNDERGRADUATE · 2023—2028")}</span><span>02 PAPERS · {photos.length} FRAMES</span></div>
      </section>

      <section className="home-intro home-intro--practice page-shell" id="overview">
        <p className="section-label" data-home-reveal>{t("HALK / 个人简介", "HALK / PROFILE")}</p>
        <div className="home-intro-grid home-practice-grid">
          <h2 data-home-reveal>{language === "zh" ? <>荆昊<br /><i>Hao Jing</i></> : <>Hao Jing<br /><i>荆昊</i></>}</h2>
          <div data-home-reveal>
            <p>{t("我学习建筑，也拍摄沿途的村庄与街巷。做研究时，我把无人机影像、点云和实地观察放在一起，分析传统村落的院落形态与材料变化。","I study architecture and photograph the villages and streets I pass through. In my research, I combine drone imagery, point clouds and field observations to study the form and materials of traditional courtyards.")}</p>
            <div className="identity-links"><AcademicLink section="education">{t("教育与研究经历","Education and research")}</AcademicLink><AcademicLink section="projects">{t("精选项目","Selected projects")}</AcademicLink></div>
          </div>
        </div>
        <div className="home-fact-grid" data-home-reveal>
          <div><strong>{t("建筑学", "ARCHITECTURE")}</strong><span>{t("本科专业", "FIELD")}</span></div>
          <div><strong>2023—2028</strong><span>{t("本科阶段", "UNDERGRADUATE")}</span></div>
          <div><strong>02</strong><span>{t("已发表论文", "PUBLISHED ARTICLES")}</span></div>
          <div><strong>{photos.length}</strong><span>{t("摄影作品", "PHOTOGRAPHS")}</span></div>
        </div>
      </section>

      <section className="work-papers page-shell" id="research">
        <div className="module-heading"><div><p className="section-label">HALK / RESEARCH</p><h2>{t("研究与论文","Research & papers")}</h2></div><a href="/research/">{t("浏览研究","Explore research")} <b>›</b></a></div>
        <PaperList compact/>
      </section>
      <Walk/>
      <section className="home-photography" id="photography">
        <div className="module-heading page-shell" data-home-reveal>
          <div><p className="section-label">{t("摄影 / 新疆", "PHOTOGRAPHY / XINJIANG")}</p><h2>{t("从五个地方出发。", "Five places in Xinjiang.")}</h2></div>
          <a href="/photography/">{t("打开摄影档案", "Open photography archive")} <b>›</b></a>
        </div>
        <article className="home-featured-series" data-home-reveal>
          <a className="module-media" href={`/photography/travel/${featuredSeries.slug}/`} aria-label={`${t("浏览", "View")} ${featuredSeries.name}`}><ResponsiveImage photo={featuredImage} sizes="100vw" /></a>
          <div className="module-shade" />
          <div className="module-copy"><p>{featuredSeries.eyebrow}</p><h3>{featuredSeries.name}</h3><span>{language === "zh" ? featuredSeries.zhName : featuredSeries.location}</span><div><a className="pill-button pill-button--light" href={`/photography/travel/${featuredSeries.slug}/`}>{t("查看系列", "View series")}</a><a className="text-link" href="/photography/">{t("全部五个系列", "All five series")} <b>›</b></a></div></div>
        </article>
        <div className="home-series-directory page-shell" data-home-reveal>
          {series.map((item, index) => <a href={`/photography/travel/${item.slug}/`} key={item.id}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item.name}</strong><small>{language === "zh" ? item.zhName : item.location}</small><b>↗</b></a>)}
        </div>
      </section>

      <section className="home-identity">
        <a href="/index/"><span>INDEX</span><strong>{t("作品索引","Index of work")}</strong><b>↗</b></a>
        <a href="/about/"><span>HALK</span><strong>{t("关于荆昊","About Hao Jing")}</strong><b>↗</b></a>
      </section>
      <section className="mail-band"><span>{t("联系","Contact")}</span><a href="mailto:hao1.jing@mail.polimi.it">hao1.jing@mail.polimi.it</a></section>
      <SiteFooter />
    </main>
  );
}
