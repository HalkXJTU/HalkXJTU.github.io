import { LocalNav } from "../local-nav";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { Lang } from "../language";


export default function AboutPage() {
  return (
    <main id="top" className="about-page">
      <SiteHeader />
      <section className="about-hero" id="profile"><p className="section-label">ABOUT / HALK</p><h1>BEHIND<br /><i>THE WORK.</i></h1><span><Lang zh="我是荆昊，建筑学本科生。我的研究和摄影都从观察一处地方开始。" en="I’m Hao Jing, an architecture student. My research and photography both begin with looking closely at a place." /></span></section>
      <LocalNav title="ABOUT HALK" links={[{ label: "PROFILE", href: "#profile" }, { label: "ACADEMIC", href: "/academic/" }, { label: "PROJECTS", href: "/academic/#projects" }, { label: "CONTACT", href: "/contact/" }]} />
      <section className="about-directory page-shell">
        <article><span>PROFILE</span><p><Lang zh="建筑学 · 本科 · 2023—2028" en="Architecture · Undergraduate · 2023—2028" /></p></article>
        <article><span>RESEARCH EXPERIENCE</span><p><Lang zh="中意遗产保护与再生联合实验室" en="Sino–Italian Joint Laboratory for Heritage Conservation and Regeneration" /></p></article>
        <article id="cv"><span>ACADEMIC PROFILE</span><Lang zh={<a href="/academic/?lang=zh">查看学术档案 ↗</a>} en={<a href="/academic/?lang=en">View academic profile ↗</a>} /></article>
        <article id="awards"><span>PROJECTS</span><Lang zh={<a href="/academic/?lang=zh#projects">精选项目 ↗</a>} en={<a href="/academic/?lang=en#projects">Selected projects ↗</a>} /></article>
        <article><span>ORCID</span><a href="https://orcid.org/0009-0009-9396-4258" target="_blank" rel="noreferrer">0009-0009-9396-4258 ↗</a></article>
        <article><span>CONTACT</span><a href="mailto:hao1.jing@mail.polimi.it">hao1.jing@mail.polimi.it ↗</a></article>
      </section>
      <SiteFooter label="ABOUT HALK" />
    </main>
  );
}
