"use client";

import { useMemo, useState } from "react";
import useTranslation from "next-translate/useTranslation";
import { Dropdown } from "@/components/dropdown";
import { Reveal } from "@/components/visuals";
import { reviews as initialReviews, type Review } from "@/lib/mock-data";

function getInitials(name: string) {
  let initials = "";
  for (const part of name.split(" ")) initials += part[0] ?? "";
  return initials;
}

export default function ReviewsPage() {
  const { t } = useTranslation();
  const [projectFilter, setProjectFilter] = useState("All");
  const [reviewList, setReviewList] = useState<Review[]>(initialReviews);
  const [notice, setNotice] = useState("");
  const projectTypes = [
    { key: "All", label: t("common:reviews.filter.all") },
    {
      key: "common:partner.category.brandStrategy",
      label: t("common:partner.category.brandStrategy"),
    },
    {
      key: "common:partner.category.creatorGrowth",
      label: t("common:partner.category.creatorGrowth"),
    },
    {
      key: "common:partner.category.contentDesign",
      label: t("common:partner.category.contentDesign"),
    },
    {
      key: "common:partner.category.socialCampaign",
      label: t("common:partner.category.socialCampaign"),
    },
  ];
  const projectOptions = projectTypes.slice(1).map((project) => ({
    label: project.label,
    value: project.label,
  }));

  const filteredReviews = useMemo(
    () =>
      projectFilter === "All"
        ? reviewList
        : reviewList.filter((review) =>
            review.kind === "sample"
              ? review.projectKey === projectFilter
              : review.project === t(projectFilter),
          ),
    [projectFilter, reviewList, t],
  );

  function addReview(values: FormData) {
    const review: Review = {
      kind: "user",
      name: String(values.get("name")),
      role: t("common:reviews.form.community"),
      project: String(values.get("project")),
      quote: String(values.get("quote")),
      rating: 5,
    };
    setReviewList((current) => [review, ...current]);
    setProjectFilter("All");
    setNotice(t("common:reviews.form.thankYou"));
  }

  const projectFilterButtons = projectTypes.map((project) => {
    function selectProject() {
      setProjectFilter(project.key);
    }

    return (
      <button
        className={`filter-chip${projectFilter === project.key ? " filter-chip-active" : ""}`}
        type="button"
        aria-pressed={projectFilter === project.key}
        onClick={selectProject}
        key={project.key}
      >
        {project.label}
      </button>
    );
  });

  const reviewCards = filteredReviews.map((review, index) => {
    const reviewerName =
      review.kind === "sample" ? t(review.nameKey) : review.name;
    const reviewerInitials = getInitials(reviewerName);

    return (
      <Reveal
        key={`${review.kind === "sample" ? review.nameKey : review.name}-${index}`}
        delay={index * 0.03}
      >
        <article className="card review-card">
          <div
            className="stars"
            aria-label={t("common:reviews.rating", {
              rating: review.rating,
            })}
          >
            ★★★★★
          </div>
          <div className="review-person">
            <span className="avatar">{reviewerInitials}</span>
            <div>
              <strong>{reviewerName}</strong>
              <span>
                {review.kind === "sample" ? t(review.roleKey) : review.role}
              </span>
            </div>
          </div>
          <p>{review.kind === "sample" ? t(review.quoteKey) : review.quote}</p>
        </article>
      </Reveal>
    );
  });

  const noticeMessage = notice ? (
    <p className="form-feedback" role="status">
      {notice}
    </p>
  ) : null;

  return (
    <>
      <section className="page-hero">
        <Reveal>
          <span className="eyebrow">{t("common:reviews.hero.eyebrow")}</span>
          <h1>
            {t("common:reviews.hero.title")}{" "}
            <span className="highlight">
              {t("common:reviews.hero.highlight")}
            </span>
          </h1>
          <p>{t("common:reviews.hero.description")}</p>
        </Reveal>
      </section>
      <section className="page-section">
        <div className="container">
          <div
            className="filter-row"
            aria-label={t("common:reviews.filter.label")}
          >
            {projectFilterButtons}
          </div>
          <div className="review-directory">{reviewCards}</div>
          <div className="review-form-wrap">
            <span className="eyebrow">{t("common:reviews.form.eyebrow")}</span>
            <h2>{t("common:reviews.form.title")}</h2>
            <p>{t("common:reviews.form.description")}</p>
            {noticeMessage}
            <form className="review-form" action={addReview}>
              <label>
                {t("common:reviews.form.name")}
                <input
                  name="name"
                  required
                  maxLength={70}
                  placeholder={t("common:reviews.form.namePlaceholder")}
                />
              </label>
              <label>
                {t("common:reviews.form.project")}
                <Dropdown
                  name="project"
                  required
                  defaultValue={projectOptions[0].value}
                  options={projectOptions}
                />
              </label>
              <label className="full-field">
                {t("common:reviews.form.experience")}
                <textarea
                  name="quote"
                  required
                  maxLength={500}
                  placeholder={t("common:reviews.form.experiencePlaceholder")}
                />
              </label>
              <button className="button button-pink" type="submit">
                {t("common:reviews.form.submit")}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
