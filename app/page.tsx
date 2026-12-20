import Image from "next/image";
import Header from "@/components/Header";
import Intro from "@/components/Intro";
import Process from "@/components/Process";
import Goals from "@/components/Goals";
import PhoneReel from "@/components/PhoneReel";
import Motion from "@/components/Motion";
import ServiceList from "@/components/ServiceList";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";

import cafe from "@/public/img/cafe.jpg";
import fashion from "@/public/img/fashion.jpg";
import beauty from "@/public/img/beauty.jpg";
import home from "@/public/img/home.jpg";
import camera from "@/public/img/camera.jpg";
import creator from "@/public/img/creator.jpg";

const sectors = [
  { img: cafe, alt: "Friends raising cups of coffee", title: "Cafés & restaurants", sub: "Cafés, bakeries, fine dining", note: "come hungry", cap: "Weekend brunch spot unlocked 🥞", likes: "12.4K", tall: true },
  { img: fashion, alt: "Neutral garments hanging on a rail", title: "Fashion & labels", sub: "Boutiques, designers, D2C", note: "wear it twice", cap: "One kurta, three looks 🤍", likes: "7.8K" },
  { img: beauty, alt: "Makeup being applied", title: "Beauty & wellness", sub: "Salons, clinics, studios", note: "glow check", cap: "Bridal glow in 10 minutes ✨", likes: "9.1K" },
  { img: home, alt: "A warm, plant-filled living room", title: "Homes & living", sub: "Interiors, real estate, décor", note: "make it home", cap: "Small flat, big makeover 🪴", likes: "5.6K", tall: true },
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

/** Small illustrations for the four "why influence" cards. */
const whyVisuals = [
  // Trust, not interruption: an ad people skip vs a creator people listen to
  <div className="wv-trust" key="t">
    <p className="wv-ad"><span>Sponsored</span><b>Skip ad ›</b></p>
    <p className="wv-bubble"><i>@follower</i> ok you convinced me, going this weekend ♥</p>
  </div>,
  // The right people: a creator's audience, mostly local
  <div className="wv-aud" key="a">
    <div className="wv-faces">{["r", "a", "k", "s", "m", "p"].map((c) => <span key={c}>{c}</span>)}</div>
    <p><b>Mostly local</b> followers who share the taste</p>
  </div>,
  // Content that keeps working: one shoot, many places
  <div className="wv-reuse" key="r">
    {["Feed", "Website", "Ads"].map((t) => <span key={t}>{t}</span>)}
  </div>,
  // Results you can see: a simple report
  <div className="wv-report" key="m">
    {[["Reach", 86], ["Saves", 64], ["Clicks", 48], ["Code uses", 32]].map(([k, v]) => (
      <p key={k}><span>{k}</span><i style={{ "--w": `${v}%` } as React.CSSProperties} /></p>
    ))}
  </div>,
];

const compare: [string, string][] = [
  ["Creators chosen by follower count", "Creators chosen for audience fit and real engagement"],
  ["A template brief sent to everyone", "A brief written around your brand and your customers"],
  ["The biggest names the budget allows", "The creators most likely to move your audience"],
  ["A screenshot report at the end", "A plain-language report, with what we would do next"],
  ["A new contact every campaign", "One small team that knows your brand by heart"],
];

const marquee = [
  "Creators", "Reels", "Launches", "Real reach", "Cafés & dining", "Fashion labels",
  "Beauty & skincare", "Collabs", "Weddings", "Lifestyle brands",
];

const shifts: [string, string][] = [
  ["more trust.", "less noise."],
  ["more faces.", "fewer ads."],
  ["more local.", "less scripted."],
  ["more listening.", "less shouting."],
];

const creatorSteps = [
  ["Say hello", "Send your handle. Every size is welcome, from 2,000 followers up."],
  ["Get matched", "We bring you brands that suit your page, not whoever pays first."],
  ["Create your way", "A clear brief, then your voice. No scripts read to camera."],
  ["Get paid on time", "Agreed upfront, paid when promised. Every single time."],
];

const faqs = [
  ["How do you choose creators?",
    "We look at who follows them, not just how many. Real comments, steady views, an audience in the right city and a style that fits your brand. Then we check their past collaborations before we suggest them."],
  ["What budget do we need?",
    "Less than most brands expect. Several smaller creators often do more than one big name, so we plan around the budget you have and show you what it can buy before anything starts."],
  ["Paid or barter: what works?",
    "Both, depending on the creator and the product. Barter suits smaller creators and products people love to try; paid work gets you firmer timelines and usage rights. We advise you on each one."],
  ["How do we know it worked?",
    "Every campaign ends with a plain report: reach, views, saves, shares, clicks, and sales through creator codes or links where you sell online. Plus what we would change next time."],
  ["Where do you work?",
    "With brands and creators anywhere in India. Campaigns can be local to one city or run across several."],
  ["How soon can a campaign go live?",
    "Usually within two to three weeks of our first conversation. If you have a launch or festival date, tell us early and we will plan back from it."],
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
          <div className="hero-glow" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-content">
              <p className="eyebrow">Influencer marketing studio</p>
              <h1>
                <Words text="We connect brands with creators" />
                <em><Words text="people already trust." start={5} /></em>
              </h1>
              <p className="hero-sub">Creator campaigns, Reels and launches for cafés, fashion, beauty and lifestyle brands.</p>
              <div className="hero-actions">
                <a href="#contact" className="btn btn-light">Start a project</a>
                <a href="#creators" className="link-arrow" data-enquiry="creator">Join as a creator</a>
              </div>
            </div>
            <div className="hero-phones" aria-hidden="true">
              <PhoneReel
                img={beauty} alt="" handle="@yourcreator" likes="9.1K" comments="246"
                caption="Bridal glow in 10 minutes ✨ full routine below" className="hp hp-1" sizes="220px"
              />
              <PhoneReel
                img={cafe} alt="" handle="@yourcreator" likes="12.4K" comments="318"
                caption="Found my new Sunday spot ☕ the hazelnut latte is unreal" className="hp hp-2" sizes="260px"
              />
              <PhoneReel
                img={fashion} alt="" handle="@yourcreator" likes="7.8K" comments="189"
                caption="3 ways to wear one kurta set 🤍" className="hp hp-3" sizes="220px"
              />
              <div className="hero-card">
                <p className="hero-card-k">Creator matched <span>✓</span></p>
                <p className="hero-card-n">Food &amp; cafés</p>
                <dl>
                  <div><dt>Followers</dt><dd>18K</dd></div>
                  <div><dt>Engagement</dt><dd>6.8%</dd></div>
                  <div><dt>Local audience</dt><dd>72%</dd></div>
                </dl>
              </div>
              <p className="hand hero-hand">this is what we make ↓</p>
              <div className="badge">
                <svg viewBox="0 0 120 120">
                  <defs><path id="badge-circle" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" /></defs>
                  <text><textPath href="#badge-circle">real creators ✦ real reach ✦ real trust ✦ </textPath></text>
                </svg>
                <span>✦</span>
              </div>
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

        {/* STATEMENT */}
        <section className="statement">
          <div className="wrap">
            <h2 className="statement-title reveal">
              <span className="statement-muted">
                Not just{" "}
                <span className="strike">
                  followers.
                  <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 28C62 12 150 32 296 10" pathLength={1} />
                  </svg>
                </span>
              </span>
              <br />
              <em>Real influence.</em>
            </h2>
            <p className="hand statement-note reveal">the kind people actually act on ↓</p>
            <ul className="shifts reveal" aria-label="What changes with Zariya">
              {shifts.map(([more, less]) => (
                <li key={more}><span>{more}</span><span>{less}</span></li>
              ))}
            </ul>
          </div>
        </section>

        {/* STUDIO */}
        <section className="studio" id="studio">
          <div className="wrap studio-grid">
            <div className="studio-visual">
              <figure className="studio-main mask">
                <Image src={camera} alt="A creator holding a camera up to the sun" placeholder="blur" sizes="(max-width: 980px) 80vw, 34vw" />
              </figure>
              <div className="studio-inset">
                <PhoneReel
                  img={fashion} alt="A creator's Reel styling a new collection" handle="@yourcreator"
                  likes="8.9K" comments="204" caption="3 ways to wear one kurta set 🤍 which is your fave?"
                  sizes="(max-width: 980px) 40vw, 16vw"
                />
              </div>
              <p className="studio-caption reveal">Est. 2026 &nbsp;—&nbsp; Creators, Reels &amp; real reach</p>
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
        <section className="ribbon-wrap" aria-label="What we make">
          <div className="ribbon">
            <div className="marquee-track">
              {[...marquee, ...marquee].map((m, i) => (
                <span key={i} aria-hidden={i >= marquee.length}>{m}</span>
              ))}
            </div>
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
                <figure key={s.title} className="sector">
                  <div className="sector-media reveal">
                    <PhoneReel img={s.img} alt={s.alt} handle="@yourcreator" likes={s.likes} comments="214" caption={s.cap} sizes="(max-width: 980px) 45vw, 22vw" />
                    <span className="sticker" aria-hidden="true">{s.note}</span>
                  </div>
                  <figcaption className="reveal"><span>{s.title}</span><small>{s.sub}</small></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* GOALS */}
        <section className="goals-section" id="goals">
          <div className="wrap goals-grid">
            <div className="goals-intro">
              <Label n="04">Campaigns</Label>
              <h2 className="reveal">It starts with <em>what you want.</em></h2>
              <p className="reveal">
                Tell us what a good month looks like for your brand. Pick your goals and see how we would go about it.
              </p>
              <p className="hand goals-hint reveal" aria-hidden="true">pick a few →</p>
            </div>
            <Goals />
          </div>
        </section>

        {/* WHY INFLUENCE / WHY ZARIYA */}
        <section className="why" id="why">
          <div className="wrap">
            <div className="why-intro">
              <div>
                <Label n="05">Why influence</Label>
                <h2 className="reveal">People buy from people <em className="hl">they trust.</em></h2>
              </div>
              <p className="why-lede reveal">
                An advert asks for attention. A creator people already follow earns it, in their own words, in a feed
                their audience chose. Influence works because it borrows trust that took years to build, and puts your
                brand inside it.
              </p>
            </div>

            <ol className="why-cards">
              {whyPoints.map((w, i) => (
                <li key={w.title} className="why-card reveal">
                  <div className="wv" aria-hidden="true">{whyVisuals[i]}</div>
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
                <p className="hand wz-hand" aria-hidden="true">spot the difference →</p>
              </div>
              <div className="wz-cards">
                <div className="wz-card wz-card--usual reveal">
                  <p className="wz-k">The usual way</p>
                  <ul>
                    {compare.map(([usual]) => <li key={usual}><span aria-hidden="true">✕</span>{usual}</li>)}
                  </ul>
                </div>
                <div className="wz-card wz-card--ours reveal">
                  <p className="wz-k">The Zariya way</p>
                  <ul>
                    {compare.map(([, ours]) => <li key={ours}><span aria-hidden="true">✓</span>{ours}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="process" id="process">
          <div className="wrap">
            <div className="section-head split">
              <div>
                <Label n="06">How we work</Label>
                <h2 className="reveal">A considered process, <em>start to finish</em></h2>
                <p className="hand process-note reveal" aria-hidden="true">you&apos;ll always know what&apos;s next</p>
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
          <div className="wrap manifesto-inner">
            <blockquote className="reveal">
              <p>“People don&apos;t follow brands. They follow people they believe. Our work is simply to make that introduction.”</p>
              <cite>The Zariya studio</cite>
            </blockquote>
            <div className="comments reveal" aria-label="What happens under a good creator post">
              <p className="hand comments-note">what a good collab sounds like ↓</p>
              <ul>
                {[
                  ["r", "where is this?? going this weekend"],
                  ["a", "just ordered mine 🙌"],
                  ["k", "need the link pls"],
                  ["s", "your last rec was so good, trusting you on this one"],
                  ["m", "tagging my sister, we're going"],
                ].map(([i, t], n) => (
                  <li key={t} style={{ "--i": n } as React.CSSProperties}>
                    <span className="c-av" aria-hidden="true">{i}</span>
                    <p><b>@follower</b> {t}</p>
                    <span className="c-heart" aria-hidden="true">♥</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CREATORS */}
        <section className="creators" id="creators">
          <div className="wrap creators-grid">
            <div className="creators-visual">
              <PhoneReel
                img={creator} alt="A creator's Reel" handle="@you" likes="3.2K" comments="96"
                caption="Golden hour, new collab, same honest me 🌅" className="creators-phone" sizes="(max-width: 980px) 60vw, 22vw"
              />
              <div className="notif reveal">
                <span className="notif-icon" aria-hidden="true">Z</span>
                <div>
                  <p className="notif-k">Zariya · now</p>
                  <p className="notif-t">New collab for you: café launch, paid</p>
                </div>
              </div>
              <div className="notif notif-2 reveal">
                <span className="notif-icon" aria-hidden="true">₹</span>
                <div>
                  <p className="notif-k">Payment · today</p>
                  <p className="notif-t">Paid on time, as promised</p>
                </div>
              </div>
              <p className="hand creators-hand">this could be you ↗</p>
            </div>
            <div>
              <Label n="07">For creators</Label>
              <h2 className="reveal">Join the <em className="hl">Zariya circle</em></h2>
              <p className="reveal">
                We work with creators of every size, from 2,000 followers to 2 lakh, who make thoughtful work and care
                about their community. Fair pay, clear briefs and payments on time, every time.
              </p>
              <ol className="c-steps reveal">
                {creatorSteps.map(([t, d], i) => (
                  <li key={t}>
                    <span className="c-num">{String(i + 1).padStart(2, "0")}</span>
                    <div><h3>{t}</h3><p>{d}</p></div>
                  </li>
                ))}
              </ol>
              <p className="c-perks reveal">
                Also: invitations to launches, tastings and creator evenings, and honest advice on rates and pitching.
              </p>
              <a href="#contact" className="btn btn-outline reveal" data-enquiry="creator">Apply as a creator</a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq" id="faq">
          <div className="wrap faq-grid">
            <div>
              <Label n="08">Questions</Label>
              <h2 className="reveal">Good to <em>know.</em></h2>
              <p className="hand faq-note reveal" aria-hidden="true">ask us anything else ↘</p>
            </div>
            <div className="faq-list">
              {faqs.map(([q, a]) => (
                <details key={q} className="reveal">
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact" id="contact">
          <div className="wrap contact-grid">
            <div className="contact-copy">
              <Label n="09">Contact</Label>
              <h2 className="reveal">Let&apos;s begin <em>a conversation</em></h2>
              <p className="reveal">Tell us a little about your brand or your channel. We reply within one working day.</p>
              <p className="hand contact-note reveal" aria-hidden="true">we read every one ✎</p>
              <dl className="contact-details reveal">
                <div><dt>Email</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
                <div><dt>WhatsApp</dt><dd><a href={`tel:+${SITE.whatsapp}`}>{SITE.phone}</a></dd></div>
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
              <a href="#faq">FAQ</a>
              <a href="#creators">Creators</a>
              <a href={SITE.instagram} target="_blank" rel="noopener">Instagram</a>
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener">WhatsApp</a>
              <a href="#top">Back to top ↑</a>
            </nav>
          </div>
        </div>
      </footer>

      <a className="wa-float" href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi Zariya, I'd like to know more.")}`} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7a10.7 10.7 0 0 1-5.5-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-1-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7a.6.6 0 0 0 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.3 14.3 0 0 0 5.5 4.9c2 .9 2.8 1 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.4-.3-.7-.5Z"/></svg>
        <span>Chat with us</span>
      </a>
    </>
  );
}
