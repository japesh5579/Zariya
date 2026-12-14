import Image from "next/image";
import Header from "@/components/Header";
import Intro from "@/components/Intro";
import Process from "@/components/Process";
import Motion from "@/components/Motion";
import ServiceList from "@/components/ServiceList";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";

import hero from "@/public/img/hero.jpg";
import cafe from "@/public/img/cafe.jpg";
import fashion from "@/public/img/fashion.jpg";
import beauty from "@/public/img/beauty.jpg";
import home from "@/public/img/home.jpg";
import seaside from "@/public/img/seaside.jpg";
import editorial from "@/public/img/editorial.jpg";
import lifestyle from "@/public/img/lifestyle.jpg";
import creator from "@/public/img/creator.jpg";

const sectors = [
  { img: cafe, alt: "Friends raising cups of coffee", title: "Cafés & restaurants", sub: "Cafés, bakeries, fine dining", tall: true },
  { img: fashion, alt: "Neutral garments hanging on a rail", title: "Fashion & labels", sub: "Boutiques, designers, D2C" },
  { img: beauty, alt: "Makeup being applied", title: "Beauty & wellness", sub: "Salons, clinics, studios" },
  { img: home, alt: "A warm, plant-filled living room", title: "Homes & living", sub: "Interiors, real estate, décor", tall: true },
];

/** Splits a phrase into words that rise in one after another. */
function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className="w"><span style={{ "--i": start + i } as React.CSSProperties}>{w}</span></span>{" "}
        </span>
      ))}
    </>
  );
}

const whyPoints = [
  { title: "Trust, not interruption",
    text: "A recommendation from a familiar face feels like advice, not advertising, so people stop and listen." },
  { title: "The right people, not just more",
    text: "Followers chose their creator for a reason. Pick the right one and you reach people who already share the taste." },
  { title: "Content that keeps working",
    text: "Every collaboration leaves you real photos and videos to reuse on your page, your website and your ads." },
  { title: "Results you can see",
    text: "Reach, saves, clicks, codes and visits are all measurable, so you know what each campaign returned." },
];

const compare: [string, string][] = [
  ["Creators chosen by follower count", "Creators chosen for audience fit and real engagement"],
  ["A template brief sent to everyone", "A brief written around your brand and your customers"],
  ["The biggest names the budget allows", "The creators most likely to move your audience"],
  ["A screenshot report at the end", "A plain-language report, with what we would do next"],
  ["A new contact every campaign", "One small team that knows your brand by heart"],
];

const marquee = [
  "Cafés & dining", "Fashion labels", "Beauty & skincare", "Homes & interiors",
  "Wellness studios", "Weddings", "Jewellery", "Lifestyle brands",
];

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return <div className="label reveal"><span className="num">{n}</span> {children}</div>;
}

export default function Home() {
  return (
    <>
      <Header />
      <Motion />

      <Intro />

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero-media" data-parallax="0.18">
            <Image
              src={hero}
              alt="Woman in a red polka-dot dress walking through a golden field"
              fill
              preload
              placeholder="blur"
              sizes="100vw"
              className="hero-img"
            />
          </div>
          <div className="hero-shade" />
          <div className="wrap hero-content">
            <p className="eyebrow">Influencer marketing studio</p>
            <h1>
              <Words text="The quiet medium between a brand and the people" />
              <em><Words text="who come to love it." start={9} /></em>
            </h1>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-light">Start a project</a>
              <a href="#creators" className="link-arrow" data-enquiry="creator">Join as a creator</a>
            </div>
          </div>
          <div className="wrap hero-foot">
            <span>Creator campaigns · Content · Experiences</span>
            <a href="#studio" className="scroll-cue">Scroll</a>
          </div>
        </section>

        {/* DEFINITION */}
        <section className="definition">
          <div className="wrap def-inner reveal">
            <p className="def-word">ज़रिया <span>/ za·ri·ya /</span></p>
            <p className="def-text"><em>noun.</em> The way through; the medium by which something arrives where it belongs.</p>
          </div>
        </section>

        {/* STUDIO */}
        <section className="studio" id="studio">
          <div className="wrap studio-grid">
            <div className="studio-visual">
              <figure className="studio-main mask">
                <Image src={editorial} alt="Woman in a soft coat walking through a stone arcade" placeholder="blur" sizes="(max-width: 980px) 80vw, 34vw" />
              </figure>
              <figure className="studio-inset mask">
                <Image src={lifestyle} alt="Knitwear, denim and tulips laid out on linen" placeholder="blur" sizes="(max-width: 980px) 40vw, 16vw" />
              </figure>
              <p className="studio-caption reveal">Est. 2026 &nbsp;—&nbsp; Creator-led since day one</p>
            </div>

            <div className="studio-copy">
              <Label n="01">The studio</Label>
              <h2 className="studio-title reveal">
                The most persuasive voice is <em>a familiar one.</em>
              </h2>
              <p className="studio-lede reveal">
                Zariya is a small, deliberate studio. We pair brands with creators chosen for their influence on real
                people, not the size of their following, and shape work that feels like a recommendation rather than an advert.
              </p>

              <ol className="principles">
                {[
                  ["Audience first", "We begin with the people you want to reach, then find the voices they already listen to."],
                  ["Creator-led", "Creators speak in their own voice. Audiences can always tell when someone is reading a script."],
                  ["Measured", "Clear briefs, honest reporting and numbers you can act on: reach, saves, visits and sales."],
                ].map(([title, text], i) => (
                  <li key={title} className="principle reveal">
                    <span className="p-num">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>

              <p className="signature reveal">— The Zariya studio</p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services" id="services">
          <div className="wrap">
            <ServiceList />
          </div>
        </section>

        {/* MARQUEE */}
        <section className="marquee" aria-label="Sectors we work with">
          <div className="marquee-track">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} aria-hidden={i >= marquee.length}>{m}</span>
            ))}
          </div>
        </section>

        {/* SECTORS */}
        <section className="sectors" id="sectors">
          <div className="wrap">
            <div className="section-head split">
              <div>
                <Label n="03">Sectors</Label>
                <h2 className="reveal">For brands people <em>love to talk about</em></h2>
              </div>
              <p className="section-note reveal">We keep our focus narrow so our creator relationships run deep. These are the worlds we know best.</p>
            </div>
            <div className="sector-grid">
              {sectors.map((s) => (
                <figure key={s.title} className={`sector${s.tall ? " tall" : ""}`}>
                  <div className="frame mask">
                    <Image src={s.img} alt={s.alt} placeholder="blur" sizes="(max-width: 980px) 50vw, 25vw" />
                  </div>
                  <figcaption className="reveal"><span>{s.title}</span><small>{s.sub}</small></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* WHY INFLUENCE / WHY ZARIYA */}
        <section className="why" id="why">
          <div className="wrap">
            <div className="why-intro">
              <div>
                <Label n="04">Why influence</Label>
                <h2 className="reveal">People buy from people <em>they trust.</em></h2>
              </div>
              <p className="why-lede reveal">
                An advert asks for attention. A creator people already follow earns it, in their own words, in a feed
                their audience chose. Influence works because it borrows trust that took years to build, and puts your
                brand inside it.
              </p>
            </div>

            <ol className="why-points">
              {whyPoints.map((w, i) => (
                <li key={w.title} className="reveal">
                  <span className="why-num">{["i", "ii", "iii", "iv"][i]}</span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </li>
              ))}
            </ol>

            <div className="why-zariya">
              <div className="wz-head reveal">
                <h3>Why <em>Zariya</em></h3>
                <p>The same idea, done with more care.</p>
              </div>
              <div className="wz-table">
                <div className="wz-row wz-cols" aria-hidden="true"><span>The usual way</span><span>The Zariya way</span></div>
                {compare.map(([usual, ours]) => (
                  <div key={ours} className="wz-row reveal">
                    <p className="wz-usual">{usual}</p>
                    <p className="wz-ours">{ours}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="process" id="process">
          <div className="wrap">
            <div className="section-head split">
              <div>
                <Label n="05">How we work</Label>
                <h2 className="reveal">A considered process, <em>start to finish</em></h2>
              </div>
              <p className="section-note reveal">
                Every campaign follows the same four movements, so you always know what is happening, what comes next
                and what you will receive.
              </p>
            </div>

            <Process />

            <div className="process-foot reveal">
              <p>Most campaigns run <em>three to four weeks</em> from first conversation to final report.</p>
              <a href="#contact" className="btn">Plan your campaign</a>
            </div>
          </div>
        </section>

        {/* MANIFESTO */}
        <section className="manifesto">
          <div className="manifesto-inner">
            <figure className="manifesto-img">
              <div className="manifesto-layer" data-parallax="0.12">
                <Image src={seaside} alt="Woman in a floral dress walking by the sea" placeholder="blur" fill sizes="(max-width: 980px) 100vw, 45vw" />
              </div>
            </figure>
            <blockquote className="reveal">
              <p>“People don&apos;t follow brands. They follow people they believe. Our work is simply to make that introduction.”</p>
              <cite>The Zariya studio</cite>
            </blockquote>
          </div>
        </section>

        {/* CREATORS */}
        <section className="creators" id="creators">
          <div className="wrap creators-grid">
            <figure className="creators-img mask">
              <Image src={creator} alt="Portrait of a creator at golden hour" placeholder="blur" sizes="(max-width: 980px) 100vw, 45vw" />
            </figure>
            <div>
              <Label n="06">For creators</Label>
              <h2 className="reveal">Join the <em>Zariya circle</em></h2>
              <p className="reveal">
                We work with creators of every size, from 2,000 followers to 2 lakh, who make thoughtful work and care
                about their community. Fair pay, clear briefs and payments on time, every time.
              </p>
              <ul className="ticks reveal">
                <li>Paid and barter collaborations with brands we believe in</li>
                <li>Invitations to launches, tastings and creator evenings</li>
                <li>Guidance on rates, pitching and growth</li>
              </ul>
              <a href="#contact" className="btn btn-outline reveal" data-enquiry="creator">Apply as a creator</a>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact" id="contact">
          <div className="wrap contact-grid">
            <div className="contact-copy">
              <Label n="07">Contact</Label>
              <h2 className="reveal">Let&apos;s begin <em>a conversation</em></h2>
              <p className="reveal">Tell us a little about your brand or your channel. We reply within one working day.</p>
              <dl className="contact-details reveal">
                <div><dt>Email</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
                <div><dt>Instagram</dt><dd><a href={SITE.instagram} target="_blank" rel="noopener">{SITE.instagramHandle}</a></dd></div>
              </dl>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-top">
            <p className="footer-mark">Zariya</p>
            <p className="footer-tag">A creator-led influencer marketing studio.</p>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Zariya Social</span>
            <nav aria-label="Footer">
              <a href="#services">Services</a>
              <a href="#creators">Creators</a>
              <a href={SITE.instagram} target="_blank" rel="noopener">Instagram</a>
              <a href="#top">Back to top ↑</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
