import { Link } from "wouter";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageLayout } from "@/components/PageLayout";
import { SEOHead } from "@/components/SEOHead";
import { LanguageSwitch, SearchBox, ToolRow } from "@/components/directory/DirectoryParts";
import { DirectoryFilters, useFilters } from "@/components/directory/DirectoryFilters";
import { TEXT } from "@/components/directory/directoryText";
import { DIRECTORY, forReaders, loadIndex, needByKey, useDirectoryLang, useLoaded } from "@/lib/aiDirectory";
import { directoryPageMeta } from "@/lib/aiDirectorySeo";
import NotFound from "@/pages/not-found";

export default function AiDirectoryNeedPage({ needKey }: { needKey: string }) {
  const need = needByKey(needKey);
  return need ? <Need key={need.key} needKey={need.key} /> : <NotFound />;
}

function Need({ needKey }: { needKey: string }) {
  const need = needByKey(needKey)!;
  const [lang, setLang] = useDirectoryLang();
  const filters = useFilters();
  const t = TEXT[lang];
  const index = useLoaded("index", loadIndex);
  const meta = directoryPageMeta.need(need.key, need.en, need.count);
  const all = index.state === "ready" ? index.value.filter((tool) => tool.needs.includes(need.key)) : [];
  const shown = forReaders(all).filter(filters.matches);

  return (
    <PageLayout>
      <SEOHead title={meta.title} description={meta.description} canonical={meta.canonical} />
      <Breadcrumb items={[{ name: "Home", href: "/" }, { name: t.directory, href: "/ai-tools" }, { name: need[lang] }]} />
      <div className="mx-auto max-w-7xl px-4 pb-16 md:px-8">
        <header className="py-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="text-3xl font-extrabold md:text-4xl"><span aria-hidden="true">{need.icon} </span>{need[lang]}</h1>
            <LanguageSwitch lang={lang} onChange={setLang} />
          </div>
          <div className="mt-6 grid max-w-3xl gap-3">
            <SearchBox value={filters.query} onChange={filters.setQuery} lang={lang} />
            <DirectoryFilters filters={filters} lang={lang} />
          </div>
        </header>

        {index.state === "ready" ? (
          <>
            <p role="status" className="mb-4 text-sm text-slate-300">{shown.length ? t.results(shown.length, all.length) : t.empty}</p>
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((tool) => <ToolRow key={tool.slug} tool={tool} lang={lang} />)}
            </ul>
          </>
        ) : (
          <p role="status" className="min-h-[50vh] text-sm text-slate-300">{index.state === "failed" ? t.failed : t.loading}</p>
        )}

        <nav aria-label="Related needs" className="mt-12 flex flex-wrap gap-2">
          {DIRECTORY.needs.filter((item) => item.group === need.group && item.key !== need.key).map((item) => (
            <Link key={item.key} href={`/ai-tools/need/${item.key}`} className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm text-slate-300 hover:text-white">
              {item[lang]}
            </Link>
          ))}
        </nav>
      </div>
    </PageLayout>
  );
}
