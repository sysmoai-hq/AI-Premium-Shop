import { useState } from "react";
import { Link } from "wouter";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PageLayout } from "@/components/PageLayout";
import { SEOHead } from "@/components/SEOHead";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { LanguageSwitch, SearchBox, ToolRow, askHref } from "@/components/directory/DirectoryParts";
import { TEXT } from "@/components/directory/directoryText";
import { DIRECTORY, PRICED_PER_CATEGORY, PRICED_TOTAL, forReaders, loadIndex, matchesQuery, useDirectoryLang, useLoaded, type DirectoryLang } from "@/lib/aiDirectory";
import { directoryPageMeta } from "@/lib/aiDirectorySeo";

const RESULT_LIMIT = 24;

const HUB = {
  en: {
    intro: (tools: number, categories: number, needs: number, priced: number) =>
      `${tools} AI tools in ${categories} categories and ${needs} everyday needs: what each one does, where it falls short, and the AI Premium Shop price in taka for ${priced} of them.`,
    byNeed: "Start with what you need to do",
    byCategory: "Browse by category",
    tasks: "Real tasks, step by step",
    tasksNote: "Pick who you are, then open a tool to see its uses and limits.",
    withPrices: (n: number) => `${n} with our prices`,
    tools: (n: number) => `${n} tools`,
    help: "Not sure which tool fits? Send us the task and your budget.",
  },
  bn: {
    intro: (tools: number, categories: number, needs: number, priced: number) =>
      `${categories.toLocaleString("bn-BD")}টি ক্যাটাগরি ও ${needs.toLocaleString("bn-BD")}টি দৈনন্দিন প্রয়োজনে ${tools.toLocaleString("bn-BD")}টি এআই টুল: কোনটি কী করে, কোথায় সীমাবদ্ধতা, আর ${priced.toLocaleString("bn-BD")}টির AI Premium Shop-এর টাকায় দাম।`,
    byNeed: "আপনার কাজ দিয়ে শুরু করুন",
    byCategory: "ক্যাটাগরি অনুযায়ী দেখুন",
    tasks: "বাস্তব কাজ, ধাপে ধাপে",
    tasksNote: "আপনি কে তা বেছে নিন, তারপর টুল খুলে ব্যবহার ও সীমাবদ্ধতা দেখুন।",
    withPrices: (n: number) => `${n.toLocaleString("bn-BD")}টির দাম আছে`,
    tools: (n: number) => `${n.toLocaleString("bn-BD")}টি টুল`,
    help: "কোন টুল দরকার বুঝতে পারছেন না? কাজ আর বাজেট লিখে পাঠান।",
  },
} as const;

function SearchResults({ query, lang }: { query: string; lang: DirectoryLang }) {
  const t = TEXT[lang];
  const index = useLoaded("index", loadIndex);
  if (index.state !== "ready") return <p role="status" className="py-6 text-sm text-slate-300">{index.state === "failed" ? t.failed : t.loading}</p>;
  const found = forReaders(index.value.filter((tool) => matchesQuery(tool, query)));
  return (
    <div className="mt-4">
      <p role="status" className="mb-3 text-sm text-slate-300">{found.length ? t.results(Math.min(found.length, RESULT_LIMIT), found.length) : t.empty}</p>
      <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {found.slice(0, RESULT_LIMIT).map((tool) => <ToolRow key={tool.slug} tool={tool} lang={lang} />)}
      </ul>
    </div>
  );
}

export default function AiDirectoryPage() {
  const [lang, setLang] = useDirectoryLang();
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState(DIRECTORY.sectors[0].key);
  const t = TEXT[lang];
  const hub = HUB[lang];
  const meta = directoryPageMeta.hub(DIRECTORY.toolCount, DIRECTORY.categories.length, DIRECTORY.needs.length);
  const normalized = query.trim().toLowerCase();
  const tasks = DIRECTORY.tasks.filter((task) => task.sector === sector);
  const taskTools = DIRECTORY.taskTools as Record<string, { name: string; category: string }>;

  return (
    <PageLayout>
      <SEOHead title={meta.title} description={meta.description} canonical={meta.canonical} />
      <Breadcrumb items={[{ name: "Home", href: "/" }, { name: t.directory }]} />
      <div className="mx-auto max-w-7xl px-4 pb-16 md:px-8">
        <header className="py-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="text-3xl font-extrabold md:text-5xl">{t.directory}</h1>
            <LanguageSwitch lang={lang} onChange={setLang} />
          </div>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">{hub.intro(DIRECTORY.toolCount, DIRECTORY.categories.length, DIRECTORY.needs.length, PRICED_TOTAL)}</p>
          <div className="mt-6 max-w-2xl"><SearchBox value={query} onChange={setQuery} lang={lang} /></div>
          {normalized.length >= 2 && <SearchResults query={normalized} lang={lang} />}
        </header>

        <section aria-labelledby="by-need">
          <h2 id="by-need" className="text-2xl font-bold">{hub.byNeed}</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DIRECTORY.groups.map((group) => (
              <div key={group.key}>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#f4b942]">{group[lang]}</h3>
                <ul className="mt-2">
                  {DIRECTORY.needs.filter((need) => need.group === group.key).map((need) => (
                    <li key={need.key}>
                      <Link href={`/ai-tools/need/${need.key}`} className="flex min-h-11 items-center gap-2 text-sm text-slate-300 hover:text-white">
                        <span aria-hidden="true">{need.icon}</span>
                        <span>{need[lang]}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="by-category" className="mt-14">
          <h2 id="by-category" className="text-2xl font-bold">{hub.byCategory}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {DIRECTORY.categories.map((category) => (
              <li key={category.key}>
                <Link href={`/ai-tools/category/${category.key}`} className="flex h-full items-start gap-3 rounded-xl border border-white/10 bg-[#101633] p-4 hover:border-[#f4b942]/40">
                  <span aria-hidden="true" className="text-xl">{category.icon}</span>
                  <span>
                    <span className="block text-sm font-bold text-white">{category[lang]}</span>
                    <span className="mt-1 block text-xs text-slate-400">
                      {hub.tools(category.count)}
                      {PRICED_PER_CATEGORY[category.key] ? ` · ${hub.withPrices(PRICED_PER_CATEGORY[category.key])}` : ""}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="real-tasks" className="mt-14">
          <h2 id="real-tasks" className="text-2xl font-bold">{hub.tasks}</h2>
          <p className="mt-2 text-sm text-slate-300">{hub.tasksNote}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {DIRECTORY.sectors.map((item) => (
              <button key={item.key} type="button" aria-pressed={sector === item.key} onClick={() => setSector(item.key)}
                className={`min-h-11 rounded-xl border px-4 text-sm font-semibold ${sector === item.key ? "border-[#f4b942] bg-[#f4b942] text-[#0a0e27]" : "border-white/15 text-slate-300 hover:text-white"}`}>
                {item[lang]}
              </button>
            ))}
          </div>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {tasks.map((task) => (
              <li key={task.id} className="rounded-xl border border-white/10 bg-[#101633] p-5">
                <h3 className="font-bold text-white">{task[lang]}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{task.how[lang]}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {task.tools.map((slug) => (
                    <li key={slug}>
                      <a href={`/ai-tools/category/${taskTools[slug].category}#${slug}`} className="inline-flex min-h-11 items-center rounded-full border border-[#f4b942]/30 px-4 text-sm font-semibold text-[#f4b942] hover:bg-[#f4b942]/10">
                        {taskTools[slug].name}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 rounded-2xl border border-white/10 bg-[#101633] p-6">
          <p className="text-base font-semibold text-white">{hub.help}</p>
          <p className="mt-2 text-sm text-slate-300">{t.confirm}</p>
          <WhatsAppLink href={askHref("choosing an AI tool")} productName="ai_directory_help" buttonLocation="ai_directory_hub"
            className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-[#008236] px-5 text-sm font-bold text-white">
            {t.askAbout}
          </WhatsAppLink>
        </section>
      </div>
    </PageLayout>
  );
}
