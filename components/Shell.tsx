import type { ReactNode } from "react";
import Chat from "./Chat";
import { info } from "@/lib/info";
import { sites, type SiteId } from "@/lib/sites";

export default function Shell({ site, home, children }: { site: SiteId; home?: boolean; children: ReactNode }) {
  return (
    <div className={`site ${site}`}>
      <nav><a className="brand" href="/">{sites[site].brand}</a>
        <span>{home && info[site].nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}<a href="/documents">Documents</a></span></nav>
      <main>{children}</main>
      <footer>
        <div><strong className="brand">{sites[site].brand}</strong><p>{info[site].about}</p></div>
        <div><h2>Contact</h2>{info[site].contact.map(([k, v]) => <p key={k}>{k}: {v}</p>)}</div>
        <div><h2>This website</h2><p><a href="/documents">Documents the assistant reads</a></p></div>
        <p className="legal">{sites[site].brand} is a fictional business, built as a portfolio demo. Pictures are stand-ins.</p>
      </footer>
      <Chat site={site} />
    </div>
  );
}
