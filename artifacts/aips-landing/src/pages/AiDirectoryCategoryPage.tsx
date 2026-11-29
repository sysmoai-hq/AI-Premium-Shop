import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageLayout } from "@/components/PageLayout";
import { SEOHead } from "@/components/SEOHead";
import { LanguageSwitch, SearchBox, ToolCard } from "@/components/directory/DirectoryParts";
import { DirectoryFilters, useFilters } from "@/components/directory/DirectoryFilters";
import { TEXT } from "@/components/directory/directoryText";
import { DIRECTORY, categoryByKey, forReaders, loadCategory, useDirectoryLang, useLoaded } from "@/lib/aiDirectory";
import { directoryPageMeta } from "@/lib/aiDirectorySeo";
import NotFound from "@/pages/not-found";

export default function AiDirectoryCategoryPage({ categoryKey }: { categoryKey: string }) {
  const category = categoryByKey(categoryKey);
  return category ? <Category key={category.key} categoryKey={category.key} /> : <NotFound />;
}

function Category({ categoryKey }: { categoryKey: string }) {
  const category = categoryByKey(categoryKey)!;
  const [lang, setLang] = useDirectoryLang();
  const filters = useFilters();
  const t = TEXT[lang];
  const tools = useLoaded(categoryKey, () => loadCategory(categoryKey));
  const meta = directoryPageMeta.category(category.key, category.en, category.count);
  const shown = tools.state === "ready" ? forReaders(tools.value).filter(filters.matches) : [];

  // A link to /ai-tools/category/x#tool arrives before the cards exist, so scroll once they do.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (tools.state !== "ready" || scrolled) return;
    setScrolled(true);
    const target = window.location.hash.slice(1);
    if (target) window.setTimeout(() => document.getElementById(target)?.scrollIntoView(), 50);
  }, [tools.state, scrolled]);

  return (
    <PageLayout>
      <SEOHead title={meta.title} description={meta.description} canonical={meta.canonical} />
      <Breadcrumb items={[{ name: "Home", href: "/" }, { name: t.directory, href: "/ai-tools" }, { name: category[lang] }]} />
      <div className="mx-auto max-w-7xl px-4 pb-16 md:px-8">
        <header className="py-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="text-3xl font-extrabold md:text-4xl"><span aria-hidden="true">{category.icon} </span>{category[lang]}</h1>
            <LanguageSwitch lang={lang} onChange={setLang} />
          </div>
          <div className="mt-6 grid max-w-3xl gap-3">
            <SearchBox value={filters.query} onChange={filters.setQuery} lang={lang} />
            <DirectoryFilters filters={filters} lang={lang} />
          </div>
        </header>

        {tools.state === "ready" ? (
          <>
            <p role="status" className="mb-4 text-sm text-slate-300">{shown.length ? t.results(shown.length, tools.value.length) : t.empty}</p>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {shown.map((tool) => <ToolCard key={tool.slug} tool={tool} lang={lang} />)}
            </div>
          </>
        ) : (
          <p role="status" className="min-h-[50vh] text-sm text-slate-300">{tools.state === "failed" ? t.failed : t.loading}</p>
        )}

        <nav aria-label="Other categories" className="mt-12 flex flex-wrap gap-2">
          {DIRECTORY.categories.filter((item) => item.key !== category.key).map((item) => (
            <Link key={item.key} href={`/ai-tools/category/${item.key}`} className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm text-slate-300 hover:text-white">
              {item[lang]}
            </Link>
          ))}
        </nav>
      </div>
    </PageLayout>
  );
}
