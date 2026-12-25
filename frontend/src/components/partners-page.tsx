"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import useTranslation from "next-translate/useTranslation";
import { PhotoPlaceholder, Reveal } from "@/components/visuals";
import { partners } from "@/lib/mock-data";

const filters = [
  "All",
  "YouTube",
  "Instagram",
  "Pinterest",
  "Twitter",
] as const;

export default function PartnersPage() {
  const { t } = useTranslation();
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const visiblePartners = useMemo(
    () =>
      active === "All"
        ? partners
        : partners.filter((partner) => partner.platform === active),
    [active],
  );

  const filterButtons = filters.map((filter) => {
    function selectFilter() {
      setActive(filter);
    }

    const label =
      filter === "All"
        ? t("common:partners.filter.all")
        : t(`common:platform.${filter.toLowerCase()}`);

    return (
      <button
        className={`filter-chip${active === filter ? " filter-chip-active" : ""}`}
        type="button"
        aria-pressed={active === filter}
        onClick={selectFilter}
        key={filter}
      >
        {label}
      </button>
    );
  });

  const partnerCards = visiblePartners.map((partner, index) => (
    <Reveal key={partner.slug} delay={index * 0.04}>
      <article className="case-card">
        <PhotoPlaceholder
          label={t("common:partners.photoCampaign", {
            name: t(partner.nameKey),
          })}
        />
        <div className="case-card-copy">
          <div className="case-topline">
            <span>
              {t(`common:platform.${partner.platform.toLowerCase()}`)}
            </span>
            <span>{t(partner.categoryKey)}</span>
          </div>
          <h3>
            <Link href={`/partners/${partner.slug}`}>{t(partner.nameKey)}</Link>
          </h3>
          <p>{t(partner.descriptionKey)}</p>
          <span className="case-metric">{t(partner.metricKey)}</span>
          <Link
            style={{ marginLeft: "10px" }}
            className="text-link"
            href={`/partners/${partner.slug}`}
          >
            {t("common:partners.caseStudy")} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    </Reveal>
  ));

  const emptyState =
    visiblePartners.length === 0 ? <p>{t("common:partners.empty")}</p> : null;

  return (
    <>
      <section className="page-hero">
        <Reveal>
          <span className="eyebrow">{t("common:partners.hero.eyebrow")}</span>
          <h1>
            {t("common:partners.hero.title")}{" "}
            <span className="highlight">
              {t("common:partners.hero.highlight")}
            </span>
          </h1>
          <p>{t("common:partners.hero.description")}</p>
        </Reveal>
      </section>
      <section className="page-section">
        <div className="container">
          <div
            className="filter-row"
            aria-label={t("common:partners.filter.label")}
          >
            {filterButtons}
          </div>
          <div className="partner-grid">{partnerCards}</div>
          {emptyState}
        </div>
      </section>
    </>
  );
}
