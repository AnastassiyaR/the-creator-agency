"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import useTranslation from "next-translate/useTranslation";
import {
  ArrowRightIcon,
  BulbIcon,
  HeartIcon,
  SparkIcon,
} from "@/components/icons";
import { PhotoPlaceholder, Reveal } from "@/components/visuals";
import { charityCauses } from "@/lib/mock-data";

const causeIcons = [SparkIcon, HeartIcon, BulbIcon];
const charityReportKeys = [
  "common:charity.report.1",
  "common:charity.report.2",
  "common:charity.report.3",
];

function ImpactCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const start = performance.now();
    const duration = 1100;
    let frame = 0;
    const update = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value]);

  return (
    <motion.strong ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </motion.strong>
  );
}

function CharityReportGrid() {
  const { t } = useTranslation();
  const reportCards = charityReportKeys.map((key, index) => (
    <Reveal key={key} delay={index * 0.05}>
      <PhotoPlaceholder
        label={t("common:charity.report.photo", { label: t(key) })}
      />
    </Reveal>
  ));

  return <div className="report-grid">{reportCards}</div>;
}

function CharityCausesGrid() {
  const { t } = useTranslation();
  const causeCards = charityCauses.map((cause, index) => (
    <Reveal className="cause-card" delay={index * 0.06} key={cause.titleKey}>
      <span className="placeholder-mark">
        <Image src={causeIcons[index]} alt="" aria-hidden="true" />
      </span>
      <h3>{t(cause.titleKey)}</h3>
      <p>{t(cause.detailKey)}</p>
    </Reveal>
  ));

  return <div className="cause-grid">{causeCards}</div>;
}

export default function CharityPage() {
  const { t } = useTranslation();
  return (
    <>
      <section className="page-hero">
        <Reveal>
          <span className="eyebrow">{t("common:charity.hero.eyebrow")}</span>
          <h1>
            {t("common:charity.hero.title")}{" "}
            <span className="highlight">
              {t("common:charity.hero.highlight")}
            </span>
          </h1>
          <p>{t("common:charity.hero.description")}</p>
        </Reveal>
      </section>
      <section className="page-section">
        <div className="container">
          <Reveal className="work-intro-grid">
            <div>
              <span className="eyebrow">
                {t("common:charity.promise.eyebrow")}
              </span>
              <h2>{t("common:charity.promise.title")}</h2>
              <p>{t("common:charity.promise.description")}</p>
              <Link className="text-link" href="/#contact">
                {t("common:charity.promise.link")}{" "}
                <Image src={ArrowRightIcon} alt="" aria-hidden="true" />
              </Link>
            </div>
            <PhotoPlaceholder label={t("common:charity.promise.photo")} />
          </Reveal>

          <div className="impact-row">
            <Reveal className="impact-card">
              <ImpactCounter value={28} />
              <span>{t("common:charity.metric.projects")}</span>
            </Reveal>
            <Reveal className="impact-card" delay={0.06}>
              <ImpactCounter value={640} suffix="+" />
              <span>{t("common:charity.metric.hours")}</span>
            </Reveal>
            <Reveal className="impact-card" delay={0.12}>
              <ImpactCounter value={12} />
              <span>{t("common:charity.metric.causes")}</span>
            </Reveal>
          </div>

          <div className="section-heading">
            <span className="eyebrow">
              {t("common:charity.causes.eyebrow")}
            </span>
            <h2>{t("common:charity.causes.title")}</h2>
          </div>
          <CharityCausesGrid />

          <div className="section-heading report-heading">
            <span className="eyebrow">
              {t("common:charity.reports.eyebrow")}
            </span>
            <h2>{t("common:charity.reports.title")}</h2>
          </div>
          <CharityReportGrid />
        </div>
      </section>
    </>
  );
}
