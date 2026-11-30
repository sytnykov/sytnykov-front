import { getTranslations } from "next-intl/server";

import { getThanksLetters } from "@/lib/sanity/queries/thanksLetters";
import { Locale } from "@/types/locale";

import SectionHead from "../homepage/SectionHead";
import ThanksLettersGrid, { LetterView } from "./ThanksLettersGrid";

/** «Подяки та нагороди» from the admin; renders nothing while there are none. */
const ThanksLetters = async ({ locale }: { locale: string }) => {
  const letters = await getThanksLetters().catch(() => []);
  if (!letters.length) return null;

  const t = await getTranslations("experiencePage.letters");
  const pick = (v?: string | Partial<Record<Locale, string>>) =>
    typeof v === "string" ? v : v?.[locale as Locale] || v?.uk || "";

  const view: LetterView[] = letters.map((l, i) => {
    const org = pick(l.author);
    const note = pick(l.caption);
    const parts = [org, note].filter(Boolean);
    return {
      url: l.url,
      ratio: l.width && l.height ? l.width / l.height : 3 / 4,
      alt: parts.length
        ? `${t("letter")}: ${parts.join(", ")}`
        : `${t("letter")} ${i + 1}`,
      org: org || undefined,
      note: note || undefined,
    };
  });

  return (
    <section
      id="thanks"
      className="scroll-mt-24 bg-[#f3f6fd] py-14 md:py-20 xl:py-[100px]"
    >
      <div className="container max-w-[1280px]">
        <SectionHead title={t("title")} descr={t("descr")} />
        <ThanksLettersGrid
          letters={view}
          labels={{
            open: t("open"),
            prev: t("prev"),
            next: t("next"),
            close: t("close"),
          }}
        />
      </div>
    </section>
  );
};

export default ThanksLetters;
