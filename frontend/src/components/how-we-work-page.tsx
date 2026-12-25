"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import useTranslation from "next-translate/useTranslation";
import { ArrowRightIcon, CloseIcon } from "@/components/icons";
import { PhotoPlaceholder, Reveal } from "@/components/visuals";
import { faqs } from "@/lib/mock-data";

export default function HowWeWorkPage() {
  const { t } = useTranslation();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const stages = [1, 2, 3, 4].map((stage) => ({
    title: `common:work.stage.${stage}.title`,
    time: `common:work.stage.${stage}.time`,
    text: `common:work.stage.${stage}.text`,
  }));
  const stageCards = stages.map((stage, index) => (
    <Reveal className="timeline-card" delay={index * 0.05} key={stage.title}>
      <span>{t(stage.time)}</span>
      <h3>{t(stage.title)}</h3>
      <p>{t(stage.text)}</p>
    </Reveal>
  ));
  const faqItems = faqs.map((faq, index) => {
    const isOpen = openFaq === index;

    function toggleFaq() {
      setOpenFaq(isOpen ? null : index);
    }

    const answer = isOpen ? (
      <motion.div
        className="faq-answer"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <p>{t(faq.answerKey)}</p>
      </motion.div>
    ) : null;

    return (
      <div className="faq-item" key={faq.questionKey}>
        <button
          className="faq-trigger"
          type="button"
          aria-expanded={isOpen}
          onClick={toggleFaq}
        >
          {t(faq.questionKey)}
          <Image
            src={isOpen ? CloseIcon : ArrowRightIcon}
            alt=""
            aria-hidden="true"
          />
        </button>
        <AnimatePresence initial={false}>{answer}</AnimatePresence>
      </div>
    );
  });

  return (
    <>
      <section className="page-hero">
        <Reveal>
          <span className="eyebrow">{t("common:work.hero.eyebrow")}</span>
          <h1>
            {t("common:work.hero.title")}{" "}
            <span className="highlight">{t("common:work.hero.highlight")}</span>
          </h1>
          <p>{t("common:work.hero.description")}</p>
        </Reveal>
      </section>
      <section className="page-section">
        <div className="container">
          <Reveal className="work-intro-grid">
            <div>
              <span className="eyebrow">{t("common:work.team.eyebrow")}</span>
              <h2>{t("common:work.team.title")}</h2>
              <p>{t("common:work.team.description")}</p>
            </div>
            <PhotoPlaceholder label={t("common:work.team.photo")} />
          </Reveal>
          <div className="timeline">{stageCards}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t("common:work.faq.eyebrow")}</span>
            <h2>{t("common:work.faq.title")}</h2>
          </div>
          <div className="faq-list">{faqItems}</div>
        </div>
      </section>
    </>
  );
}
