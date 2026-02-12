import { cacheLife, cacheTag } from "next/cache";
import { getTranslations } from "next-intl/server";

import { getPosts } from "@/lib/jsonplaceholder";
import type { Locale } from "@/i18n/routing";

type Props = {
  locale: Locale;
};

export async function CachedPosts({ locale }: Props) {
  "use cache";

  // Cache this component output for 30s.
  cacheTag("jsonplaceholder-posts");
  cacheLife({ revalidate: 10 });

  const t = await getTranslations({ locale, namespace: "CachedPosts" });
  // const t = await getTranslations("CachedPosts");
  const renderedAt = new Date().toISOString();
  const posts = await getPosts(5);

  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="text-lg font-semibold">
        {t("title")} {locale}
      </h2>
      <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">
        {t("renderedAt")}: <span className="font-mono">{renderedAt}</span>
      </p>
      <span className="font-medium text-zinc-950 dark:text-zinc-50">
        {t("fetchedPosts", { count: posts.length })}
      </span>
    </section>
  );
}
