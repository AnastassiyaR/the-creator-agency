"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, type RefObject } from "react";
import useTranslation from "next-translate/useTranslation";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BulbIcon,
  HeartIcon,
  InstagramIcon,
  PinterestIcon,
  SparkIcon,
  TwitterIcon,
  YoutubeIcon,
} from "@/components/icons";
import { EmailJoin } from "@/components/email-join";
import {
  Highlight,
  PhotoPlaceholder,
  Ribbon,
  Reveal,
} from "@/components/visuals";
import { partners, reviews } from "@/lib/mock-data";

const platformIcons = {
  Twitter: TwitterIcon,
  Pinterest: PinterestIcon,
  YouTube: YoutubeIcon,
  Instagram: InstagramIcon,
};

const charityIcons = [
  HeartIcon,
  SparkIcon,
  HeartIcon,
  BulbIcon,
  HeartIcon,
  SparkIcon,
  HeartIcon,
  SparkIcon,
  BulbIcon,
  HeartIcon,
];

const steps = [
  {
    title: "common:step.research.title",
    text: "common:step.research.text",
    image: "common:step.research.image",
  },
  {
    title: "common:step.concept.title",
    text: "common:step.concept.text",
    image: "common:step.concept.image",
  },
  {
    title: "common:step.design.title",
    text: "common:step.design.text",
    image: "common:step.design.image",
  },
];

function PartnerCards() {
  const { t } = useTranslation();
  const cards = partners.slice(0, 5).map((partner) => (
    <article className="partner-mini" key={partner.slug}>
      <div className="partner-mini-top">
        <span className="platform-badge">
          <Image
            src={platformIcons[partner.platform]}
            alt=""
            aria-hidden="true"
          />
        </span>
        <span>{t("common:home.partners.date")}</span>
      </div>
      <strong>{t(partner.nameKey)}</strong>
      <p>{t(partner.descriptionKey)}</p>
    </article>
  ));

  return <>{cards}</>;
}

function ProcessSteps() {
  const { t } = useTranslation();
  const stepCards = steps.map((step, index) => (
    <Reveal className="work-step" delay={index * 0.06} key={step.title}>
      <div className="step-copy">
        <span className="step-number">
          {index + 1}# {t("common:home.step.process")}
        </span>
        <h3>
          {index + 1}# {t(step.title)}
          {index === 0 ? "" : ":"}
        </h3>
        <p>{t(step.text)}</p>
      </div>
      <div className="step-visual">
        <PhotoPlaceholder label={t(step.image)} />
      </div>
    </Reveal>
  ));

  return <div className="container steps-grid">{stepCards}</div>;
}

function TestimonialCards() {
  const { t } = useTranslation();
  const cards = reviews.map((review) => {
    const name = t(review.nameKey);
    let initials = "";
    for (const part of name.split(" ")) initials += part[0] ?? "";

    return (
      <article className="card review-card" key={review.nameKey}>
        <div className="review-person">
          <span className="avatar">{initials}</span>
          <div>
            <strong>{name}</strong>
            <span>{t(review.roleKey)}</span>
          </div>
        </div>
        <p>{t(review.quoteKey)}</p>
      </article>
    );
  });

  return <>{cards}</>;
}

function CharityIconGrid() {
  const iconCells = charityIcons.map((icon, index) => (
    <span className="charity-icon-cell" key={index}>
      <Image src={icon} alt="" aria-hidden="true" />
    </span>
  ));

  return (
    <div className="charity-icon-grid" aria-hidden="true">
      {iconCells}
    </div>
  );
}

export function HomeSections() {
  const { t } = useTranslation();
  const partnerTrack = useRef<HTMLDivElement>(null);
  const reviewTrack = useRef<HTMLDivElement>(null);

  function slide(track: RefObject<HTMLDivElement | null>, direction: number) {
    track.current?.scrollBy({ left: direction * 300, behavior: "smooth" });
  }

  function slidePartnersLeft() {
    slide(partnerTrack, -1);
  }

  function slidePartnersRight() {
    slide(partnerTrack, 1);
  }

  function slideReviewsLeft() {
    slide(reviewTrack, -1);
  }

  function slideReviewsRight() {
    slide(reviewTrack, 1);
  }

  return (
    <>
      <section className="hero">
        <Ribbon className="ribbon-left" />
        <Ribbon className="ribbon-right" />
        <span className="hero-deco hero-deco-one">
          <Image src={InstagramIcon} alt="" aria-hidden="true" />
        </span>
        <span className="hero-deco hero-deco-two">
          <Image src={BulbIcon} alt="" aria-hidden="true" />
        </span>
        <span className="hero-deco hero-deco-three">
          <Image src={YoutubeIcon} alt="" aria-hidden="true" />
        </span>
        <div className="hero-side-placeholder hero-hand-left">
          <PhotoPlaceholder label={t("common:ui.photoHand")} />
        </div>
        <div className="hero-side-placeholder hero-hand-right">
          <PhotoPlaceholder label={t("common:ui.photoHand")} />
        </div>
        <Reveal className="hero-content mx-auto text-center">
          <h1>
            {t("common:home.hero.title")}{" "}
            <Highlight variant="circle">
              {t("common:home.hero.highlight")}
            </Highlight>{" "}
            {t("common:home.hero.end")}
          </h1>
          <p className="hero-copy">{t("common:home.hero.description")}</p>
          <EmailJoin />
        </Reveal>
      </section>

      <section className="section partners-section" id="partners">
        <Reveal className="container">
          <div className="section-heading">
            <h2>
              {t("common:home.partners.title")}{" "}
              <Highlight>{t("common:home.partners.highlight")}</Highlight>
            </h2>
          </div>
          <div className="partner-panel">
            <div className="partner-intro">
              <h3>{t("common:home.partners.heading")}</h3>
              <p>{t("common:home.partners.description")}</p>
              <Link className="text-link" href="/partners">
                {t("common:home.partners.explore")}{" "}
                <Image src={ArrowRightIcon} alt="" aria-hidden="true" />
              </Link>
            </div>
            <div className="partner-slider-wrap">
              <div className="partner-slider-controls">
                <button
                  className="slider-control"
                  onClick={slidePartnersLeft}
                  aria-label={t("common:home.partners.scrollLeft")}
                >
                  <Image src={ArrowLeftIcon} alt="" aria-hidden="true" />
                </button>
                <button
                  className="slider-control"
                  onClick={slidePartnersRight}
                  aria-label={t("common:home.partners.scrollRight")}
                >
                  <Image src={ArrowRightIcon} alt="" aria-hidden="true" />
                </button>
              </div>
              <div className="partner-track" ref={partnerTrack}>
                <PartnerCards />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section problem-section">
        <Reveal className="container">
          <h2>{t("common:home.problem.title")}</h2>
          <div className="problem-visual">
            <span className="floating-icon">
              <Image src={BulbIcon} alt="" aria-hidden="true" />
            </span>
            <PhotoPlaceholder label={t("common:home.problem.photo")} />
            <span className="floating-icon">
              <Image src={SparkIcon} alt="" aria-hidden="true" />
            </span>
          </div>
        </Reveal>
      </section>

      <section className="section solution-section">
        <Ribbon className="solution-ribbon-left" />
        <Ribbon className="solution-ribbon-right" />
        <Reveal className="container">
          <h2>{t("common:home.solution.title")}</h2>
          <p className="lead">{t("common:home.solution.lead")}</p>
          <p className="detail">{t("common:home.solution.detail")}</p>
        </Reveal>
      </section>

      <section className="section steps-section" id="how-we-work">
        <ProcessSteps />
      </section>

      <section className="section testimonials-section" id="reviews">
        <Reveal className="container">
          <div className="testimonials-title">
            <span className="eyebrow">
              {t("common:home.testimonials.eyebrow")}
            </span>
            <h2>
              {t("common:home.testimonials.firstTitle")}{" "}
              {t("common:home.testimonials.creatorCount")}{" "}
              <Highlight>{t("common:home.testimonials.grow")}</Highlight>
            </h2>
            <h2>
              {t("common:home.testimonials.secondTitle")}{" "}
              <Highlight>{t("common:home.testimonials.canDo")}</Highlight>{" "}
              {t("common:home.testimonials.end")}
            </h2>
          </div>
          <div className="testimonials-subhead">
            <h3>{t("common:home.testimonials.heading")}</h3>
            <div className="slider-controls">
              <button
                className="slider-control"
                onClick={slideReviewsLeft}
                aria-label={t("common:home.testimonials.previous")}
              >
                <Image src={ArrowLeftIcon} alt="" aria-hidden="true" />
              </button>
              <button
                className="slider-control"
                onClick={slideReviewsRight}
                aria-label={t("common:home.testimonials.next")}
              >
                <Image src={ArrowRightIcon} alt="" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="review-track" ref={reviewTrack}>
            <TestimonialCards />
          </div>
        </Reveal>
      </section>

      <section className="section charity-section" id="charity">
        <Reveal className="container charity-cards">
          <div className="charity-visual">
            <CharityIconGrid />
            <p>{t("common:home.charity.events")}</p>
          </div>
          <div className="charity-copy">
            <span className="eyebrow">{t("common:home.charity.eyebrow")}</span>
            <h3>{t("common:home.charity.title")}</h3>
            <p>{t("common:home.charity.description")}</p>
            <Link className="text-link" href="/charity">
              {t("common:home.charity.link")}{" "}
              <Image src={ArrowRightIcon} alt="" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

export function HomePage() {
  return <HomeSections />;
}
