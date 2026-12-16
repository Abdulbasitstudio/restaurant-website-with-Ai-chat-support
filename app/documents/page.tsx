import Shell from "@/components/Shell";
import { loadDocuments, split } from "@/lib/rag";

export default async function Documents() {
  const site = "restaurant";
  const docs = await loadDocuments(site);
  return (
    <Shell site={site}>
      <article className="documents">
        <h1>What the assistant reads</h1>
        {docs.map((d, i) => {
          const chunks = split(d, site);
          return <section key={i}><h2>{chunks[0]?.doc}</h2>{chunks.map(c => <div key={c.heading}><h3>{c.heading}</h3><p>{c.text}</p></div>)}</section>;
        })}
      </article>
    </Shell>
  );
}
