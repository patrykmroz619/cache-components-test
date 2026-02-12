import { getTranslations } from "next-intl/server";

import { getTodosNoStore } from "@/lib/jsonplaceholder";
import type { Locale } from "@/i18n/routing";

type Props = {
  locale: Locale;
};

export async function NoStoreTodos({ locale }: Props) {
  const t = await getTranslations({ locale, namespace: "NoStoreTodos" });
  const todos = await getTodosNoStore(5);
  const renderedAt = new Date().toISOString();

  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="text-lg font-semibold">{t("title")}</h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        {t("description")} <span className="font-medium">cache: &quot;no-store&quot;</span>,{" "}
        {t("descriptionTail")}
      </p>
      <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">
        {t("renderedAt")}: <span className="font-mono">{renderedAt}</span>
      </p>
      <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
        {todos.map((todo) => (
          <li key={todo.id} className="flex gap-2 leading-6">
            <span
              className={
                todo.completed
                  ? "text-zinc-500 dark:text-zinc-400"
                  : "text-zinc-950 dark:text-zinc-50"
              }
            >
              {todo.completed ? "✓" : "•"}
            </span>
            <span>{todo.title}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
