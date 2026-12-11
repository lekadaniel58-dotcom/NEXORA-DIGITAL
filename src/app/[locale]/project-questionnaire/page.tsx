import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { QuestionnaireForm } from "@/components/tools/QuestionnaireForm";
import { Reveal } from "@/components/ui/Reveal";
import { Check } from "@/components/ui/Icons";
import { asLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";
import { questionnaire } from "@/content/questionnaire";
import { ui } from "@/content/ui";

export async function generateMetadata({ params }: PageProps<"/[locale]/project-questionnaire">): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const q = questionnaire[locale];
  return buildMetadata({ locale, path: "/project-questionnaire", title: q.metaTitle, description: q.metaDescription });
}

export default async function QuestionnairePage({ params }: PageProps<"/[locale]/project-questionnaire">) {
  const locale = asLocale((await params).locale);
  const q = questionnaire[locale];
  const t = ui[locale];
  return (
    <>
      <PageHero
        eyebrow={q.eyebrow}
        title={q.h1}
        lead={q.lead}
        locale={locale}
        crumbs={[{ name: t.breadcrumbHome, path: "" }, { name: t.nav.webDevelopment, path: "/web-development" }, { name: q.eyebrow, path: "/project-questionnaire" }]}
      />
      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:px-8">
          <QuestionnaireForm t={q} f={t.form} locale={locale} whatsappHref={whatsappLink(locale)} />
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal className="glass rounded-3xl p-7">
              <h2 className="font-display text-xl font-semibold">{q.howTitle}</h2>
              <ul className="mt-5 space-y-3">
                {q.how.map((c) => (
                  <li key={c} className="flex gap-3 text-sm text-steel"><Check className="mt-0.5 h-4 w-4 shrink-0 text-violet" /> {c}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08} className="glass rounded-3xl p-7">
              <h2 className="font-display text-xl font-semibold">{q.afterTitle}</h2>
              <ol className="mt-5 space-y-4">
                {q.after.map((n, i) => (
                  <li key={n} className="flex gap-4 text-sm text-steel">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-action-start to-action-end text-xs font-semibold text-white">{i + 1}</span>
                    <span className="pt-1">{n}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
