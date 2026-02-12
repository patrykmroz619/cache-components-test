import { cacheLife, cacheTag } from "next/cache";
import { getTranslations } from "next-intl/server";

import { getUser } from "@/lib/jsonplaceholder";
import type { Locale } from "@/i18n/routing";

type Props = {
  locale: Locale;
};

export async function CachedUser({ locale }: Props) {
  "use cache";

  // Cache this component output for 60s.
  cacheTag("jsonplaceholder-user-1");
  cacheLife({ expire: 20 });

  const t = await getTranslations({ locale, namespace: "CachedUser" });
  const user = await getUser(1);
  const renderedAt = new Date().toISOString();

  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="text-lg font-semibold">{t("title")}</h2>
      <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">
        {t("renderedAt")}: <span className="font-mono">{renderedAt}</span>
      </p>
      <div className="mt-4 text-sm text-zinc-700 dark:text-zinc-300">
        <div>
          <span className="font-medium text-zinc-950 dark:text-zinc-50">{user.name}</span>{" "}
          <span className="text-zinc-500 dark:text-zinc-400">(@{user.username})</span>
        </div>
        <div className="mt-1 text-zinc-600 dark:text-zinc-400">{user.email}</div>
      </div>
    </section>
  );
}
