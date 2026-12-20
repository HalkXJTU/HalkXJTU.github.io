import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import { Lang } from "../language";


export default function ContactPage() {
  return (
    <main className="contact-page" id="top">
      <SiteHeader />
      <section className="contact-page-hero">
        <p className="section-label">CONTACT / HALK</p>
        <h1>LET&apos;S MAKE<br /><i>SOMETHING</i><br />VISIBLE.</h1>
        <p className="contact-intro"><Lang zh="欢迎来信交流建筑、村落研究与摄影。" en="Write to me about architecture, village research or photography." /></p>
      </section>
      <section className="contact-details">
        <div><span>EMAIL</span><a href="mailto:hao1.jing@mail.polimi.it">hao1.jing@mail.polimi.it ↗</a></div>
        <div><span><Lang zh="学术身份 / 社交媒体" en="ACADEMIC ID / SOCIAL" /></span><p><a href="https://orcid.org/0009-0009-9396-4258" target="_blank" rel="noreferrer">ORCID 0009-0009-9396-4258 ↗</a></p></div>
        <div><span>HALK</span><p><a href="/academic/"><Lang zh="学术主页" en="Academic profile"/> ↗</a></p></div>
      </section>
      <a className="contact-mail-button" href="mailto:hao1.jing@mail.polimi.it?subject=Hello%20HALK"><Lang zh="发送邮件" en="SEND AN EMAIL" /> <span>↗</span></a>
      <SiteFooter label="BASED IN CHINA" />
    </main>
  );
}
