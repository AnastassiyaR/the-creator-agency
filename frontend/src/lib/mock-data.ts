export type Platform = "YouTube" | "Instagram" | "Pinterest" | "Twitter";

export type Partner = {
  slug: string;
  nameKey: string;
  platform: Platform;
  categoryKey: string;
  descriptionKey: string;
  metricKey: string;
  color: "pink" | "light";
};

export type Review =
  | {
      kind: "sample";
      nameKey: string;
      roleKey: string;
      projectKey: string;
      quoteKey: string;
      rating: number;
    }
  | {
      kind: "user";
      name: string;
      role: string;
      project: string;
      quote: string;
      rating: number;
    };

export type Faq = {
  questionKey: string;
  answerKey: string;
};

export type CharityCause = {
  titleKey: string;
  detailKey: string;
};

export const partners: Partner[] = [
  {
    slug: "northstar-studio",
    nameKey: "common:partner.name.northstar",
    platform: "Twitter",
    categoryKey: "common:partner.category.brandStrategy",
    descriptionKey: "common:partner.description.northstar",
    metricKey: "common:partner.metric.northstar",
    color: "pink",
  },
  {
    slug: "sunday-supply",
    nameKey: "common:partner.name.sundaySupply",
    platform: "Pinterest",
    categoryKey: "common:partner.category.contentDesign",
    descriptionKey: "common:partner.description.sundaySupply",
    metricKey: "common:partner.metric.sundaySupply",
    color: "light",
  },
  {
    slug: "the-good-edit",
    nameKey: "common:partner.name.goodEdit",
    platform: "YouTube",
    categoryKey: "common:partner.category.creatorGrowth",
    descriptionKey: "common:partner.description.goodEdit",
    metricKey: "common:partner.metric.goodEdit",
    color: "pink",
  },
  {
    slug: "morrow-beauty",
    nameKey: "common:partner.name.morrowBeauty",
    platform: "Instagram",
    categoryKey: "common:partner.category.socialCampaign",
    descriptionKey: "common:partner.description.morrowBeauty",
    metricKey: "common:partner.metric.morrowBeauty",
    color: "light",
  },
  {
    slug: "open-house",
    nameKey: "common:partner.name.openHouse",
    platform: "YouTube",
    categoryKey: "common:partner.category.videoProduction",
    descriptionKey: "common:partner.description.openHouse",
    metricKey: "common:partner.metric.openHouse",
    color: "pink",
  },
  {
    slug: "studio-flora",
    nameKey: "common:partner.name.studioFlora",
    platform: "Instagram",
    categoryKey: "common:partner.category.brandStrategy",
    descriptionKey: "common:partner.description.studioFlora",
    metricKey: "common:partner.metric.studioFlora",
    color: "light",
  },
];

export const reviews: Extract<Review, { kind: "sample" }>[] = [
  {
    kind: "sample",
    nameKey: "common:review.name.john",
    roleKey: "common:review.role.northstar",
    projectKey: "common:partner.category.brandStrategy",
    quoteKey: "common:review.quote.john",
    rating: 5,
  },
  {
    kind: "sample",
    nameKey: "common:review.name.amanda",
    roleKey: "common:review.role.amanda",
    projectKey: "common:partner.category.creatorGrowth",
    quoteKey: "common:review.quote.amanda",
    rating: 5,
  },
  {
    kind: "sample",
    nameKey: "common:review.name.nicholas",
    roleKey: "common:review.role.sundaySupply",
    projectKey: "common:partner.category.contentDesign",
    quoteKey: "common:review.quote.nicholas",
    rating: 5,
  },
  {
    kind: "sample",
    nameKey: "common:review.name.maya",
    roleKey: "common:review.role.morrowBeauty",
    projectKey: "common:partner.category.socialCampaign",
    quoteKey: "common:review.quote.maya",
    rating: 5,
  },
  {
    kind: "sample",
    nameKey: "common:review.name.elliot",
    roleKey: "common:review.role.elliot",
    projectKey: "common:partner.category.creatorGrowth",
    quoteKey: "common:review.quote.elliot",
    rating: 5,
  },
];

export const faqs: Faq[] = [
  {
    questionKey: "common:work.faq.question1",
    answerKey: "common:work.faq.answer1",
  },
  {
    questionKey: "common:work.faq.question2",
    answerKey: "common:work.faq.answer2",
  },
  {
    questionKey: "common:work.faq.question3",
    answerKey: "common:work.faq.answer3",
  },
  {
    questionKey: "common:work.faq.question4",
    answerKey: "common:work.faq.answer4",
  },
];

export const charityCauses: CharityCause[] = [
  {
    titleKey: "common:charity.cause.creative",
    detailKey: "common:charity.cause.creativeDetail",
  },
  {
    titleKey: "common:charity.cause.care",
    detailKey: "common:charity.cause.careDetail",
  },
  {
    titleKey: "common:charity.cause.green",
    detailKey: "common:charity.cause.greenDetail",
  },
];
