import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { CachedPosts } from "../components/CachedPosts";
import { CachedUser } from "../components/CachedUser";
import { LanguageSelect } from "../components/LanguageSelect";
import { NoStoreTodos } from "../components/NoStoreTodos";
import type { Locale } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "HomePage" });

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-950 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto w-full max-w-3xl space-y-8">
        <header className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
            <LanguageSelect locale={locale} label={t("languageLabel")} />
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{t("description")}</p>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">{t("note")}</p>
        </header>

        <div className="grid gap-6">
          <CachedPosts locale={locale} />
          <Suspense
            fallback={
              <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
                {t("todosLoading")}
              </div>
            }
          >
            <CachedUser locale={locale} />
          </Suspense>
          <Suspense
            fallback={
              <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
                {t("todosLoading")}
              </div>
            }
          >
            <NoStoreTodos locale={locale} />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
