import Link from "next/link";
import { notFound } from "next/navigation";
import useTranslation from "next-translate/useTranslation";
import { PhotoPlaceholder, Reveal } from "@/components/visuals";
import { partners } from "@/lib/mock-data";

export function generateStaticParams() {
  return partners.map((partner) => ({ slug: partner.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { t } = useTranslation();
  const { slug } = await params;
  const partner = partners.find((item) => item.slug === slug);
  if (!partner) notFound();

  return (
    <>
      <section className="page-hero">
        <Reveal>
          <Link className="text-link" href="/partners">
            {t("common:caseStudy.back")}
          </Link>
          <span className="eyebrow">
            {t(`common:platform.${partner.platform.toLowerCase()}`)} ·{" "}
            {t(partner.categoryKey)}
          </span>
          <h1>
            {t("common:caseStudy.title", { name: t(partner.nameKey) })}{" "}
            <span className="highlight">{t("common:caseStudy.highlight")}</span>
          </h1>
          <p>{t(partner.descriptionKey)}</p>
        </Reveal>
      </section>
      <section className="page-section">
        <div className="container">
          <Reveal className="case-study-hero">
            <PhotoPlaceholder
              label={t("common:caseStudy.photo", { name: t(partner.nameKey) })}
            />
            <div className="case-study-result">
              <span className="eyebrow">{t("common:caseStudy.result")}</span>
              <strong>{t(partner.metricKey)}</strong>
              <p>{t("common:caseStudy.resultDescription")}</p>
            </div>
          </Reveal>
          <div className="case-study-copy">
            <Reveal>
              <span className="eyebrow">{t("common:caseStudy.brief")}</span>
              <h2>{t("common:caseStudy.briefTitle")}</h2>
              <p>
                {t(partner.descriptionKey)}{" "}
                {t("common:caseStudy.briefDescription")}
              </p>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{t("common:caseStudy.whatWeDid")}</span>
              <h2>{t("common:caseStudy.whatWeDidTitle")}</h2>
              <p>{t("common:caseStudy.whatWeDidDescription")}</p>
            </Reveal>
          </div>
          <div className="case-study-back">
            <Link className="button button-pink" href="/partners">
              {t("common:caseStudy.explore")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
