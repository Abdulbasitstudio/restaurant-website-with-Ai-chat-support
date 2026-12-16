import { info, itemDetails } from "@/lib/info";
import type { SiteId } from "@/lib/sites";

export const Details = ({ name }: { name: string }) => (
  <details className="more"><summary>More details</summary>
    <dl>{itemDetails(name).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
  </details>
);

export const About = ({ site }: { site: SiteId }) => (
  <section className="about">
    <p>{info[site].about}</p>
    <dl>{info[site].facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </section>
);

export const Faq = ({ site }: { site: SiteId }) => (
  <>
    <section id="faq" className="faq"><h2 className="title">Common questions</h2>
      {info[site].faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </section>
    <section id="contact" className="contact"><h2 className="title">Contact</h2>
      <dl>{info[site].contact.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </section>
  </>
);
