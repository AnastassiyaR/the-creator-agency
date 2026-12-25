import useTranslation from "next-translate/useTranslation";
import { Reveal } from "@/components/visuals";

const leads = [
  {
    name: "common:admin.review.name.jamie",
    email: "jamie@example.com",
    interest: "common:admin.interest.creatorGrowth",
    date: "common:admin.lead.today",
    status: "common:admin.lead.new",
  },
  {
    name: "common:admin.review.name.robin",
    email: "robin@example.com",
    interest: "common:admin.interest.brandStrategy",
    date: "common:admin.lead.yesterday",
    status: "common:admin.lead.inReview",
  },
  {
    name: "common:admin.review.name.alex",
    email: "alex@example.com",
    interest: "common:admin.interest.socialCampaign",
    date: "common:admin.lead.dec18",
    status: "common:admin.lead.contacted",
  },
];

const recentReviews = [
  {
    name: "common:review.name.maya",
    project: "common:admin.interest.socialCampaign",
    submitted: "common:admin.lead.today",
  },
  {
    name: "common:review.name.elliot",
    project: "common:admin.interest.creatorGrowth",
    submitted: "common:admin.lead.dec19",
  },
];

export default function AdminPage() {
  const { t } = useTranslation();
  const leadRows = leads.map((lead) => (
    <tr key={lead.email}>
      <td>{t(lead.name)}</td>
      <td>{lead.email}</td>
      <td>{t(lead.interest)}</td>
      <td>{t(lead.date)}</td>
      <td>
        <span className="status-pill">{t(lead.status)}</span>
      </td>
    </tr>
  ));
  const reviewRows = recentReviews.map((review) => (
    <tr key={review.name}>
      <td>{t(review.name)}</td>
      <td>{t(review.project)}</td>
      <td>{t(review.submitted)}</td>
      <td>
        <span className="status-pill">
          {t("common:admin.reviews.needsReview")}
        </span>
      </td>
    </tr>
  ));

  return (
    <>
      <section className="page-hero">
        <Reveal>
          <span className="eyebrow">{t("common:admin.hero.eyebrow")}</span>
          <h1>
            {t("common:admin.hero.title")}{" "}
            <span className="highlight">
              {t("common:admin.hero.highlight")}
            </span>
          </h1>
          <p>{t("common:admin.hero.description")}</p>
        </Reveal>
      </section>
      <section className="page-section">
        <div className="container">
          <div className="admin-banner">{t("common:admin.banner")}</div>
          <div className="admin-stats">
            <div className="admin-stat">
              <span>{t("common:admin.stat.leads")}</span>
              <strong>12</strong>
            </div>
            <div className="admin-stat">
              <span>{t("common:admin.stat.reviews")}</span>
              <strong>4</strong>
            </div>
            <div className="admin-stat">
              <span>{t("common:admin.stat.projects")}</span>
              <strong>8</strong>
            </div>
          </div>
          <Reveal>
            <h2>{t("common:admin.leads.title")}</h2>
            <div className="table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>{t("common:admin.table.name")}</th>
                    <th>{t("common:admin.table.email")}</th>
                    <th>{t("common:admin.table.interest")}</th>
                    <th>{t("common:admin.table.received")}</th>
                    <th>{t("common:admin.table.status")}</th>
                  </tr>
                </thead>
                <tbody>{leadRows}</tbody>
              </table>
            </div>
          </Reveal>
          <Reveal className="admin-review-list">
            <h2>{t("common:admin.reviews.title")}</h2>
            <div className="table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>{t("common:admin.table.reviewer")}</th>
                    <th>{t("common:admin.table.project")}</th>
                    <th>{t("common:admin.table.submitted")}</th>
                    <th>{t("common:admin.table.status")}</th>
                  </tr>
                </thead>
                <tbody>{reviewRows}</tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
