export type CaseStudy = {
  slug: string;
  title: string;
  description: string;
  tag: string;
  metric: string;
  overview: string;
  problem: string[];
  rootCause: string;
  solution: string[];
  solutionNote: string;
  result: string[];
  keyTakeaway: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "timezone-validation-fix",
    title: "Timezone Validation Fix",
    description:
      "Blocked premature timesheet submissions on a UK booking platform by isolating Europe/London validation without mutating stored timestamps.",
    tag: "Backend / System Design",
    metric: "100% accurate shift-start enforcement across GMT & BST",
    overview:
      "A UK-based booking platform allowed workers to submit timesheets before their shift started due to a timezone mismatch between server/local time and UK shift schedules.",
    problem: [
      "Early submissions passed validation before shifts began",
      "Checks depended on local/server time instead of UK regional time",
      "Daylight saving transitions (GMT to BST) caused recurring discrepancies",
    ],
    rootCause:
      "The backend validation logic compared shift timestamps against the host server's local clock rather than evaluating the current instant in the Europe/London timezone.",
    solution: [
      "Convert the current server instant into Europe/London time strictly inside the validation layer",
      "Compare the UK-converted current time against the shift start timestamp",
      "Block submission unless the shift has started in UK local time",
    ],
    solutionNote:
      "Do not modify stored timestamps or mutate user-submitted payloads. Keep timezone rules isolated to the validation boundary.",
    result: [
      "Blocked premature timesheet submissions across all regions",
      "Preserved raw UTC/submitted timestamps for clean audit trails",
      "Handled GMT/BST daylight transitions automatically",
    ],
    keyTakeaway:
      "Business rules can be timezone-aware, while stored records should remain timezone-agnostic.",
    image: "/assets/img/timezone-validation-flow.svg",
    imageAlt: "Timezone validation flow diagram for UK-based timesheet submissions",
    imageWidth: 960,
    imageHeight: 440,
  },
  {
    slug: "multi-branch-pos-order-sync",
    title: "Multi-Branch POS & Order Sync",
    description:
      "Replaced WhatsApp closing photos and manual spreadsheets with an offline-capable POS and unified stock ledger across 4 outlets and web orders.",
    tag: "Business Systems / POS & Orders",
    metric: "Same-night branch reconciliation & near-zero overselling",
    overview:
      "A four-branch retail and food brand was taking orders across shop counters, a WhatsApp desk, and an online storefront while reconciling stock once a week in spreadsheets.",
    problem: [
      "Online orders frequently sold items already purchased at physical counters",
      "Branch managers sent register totals via WhatsApp photos at closing",
      "Internet dropouts at retail counters stalled billing during peak hours",
    ],
    rootCause:
      "Each sales channel wrote to separate tools with no shared inventory reservation model, and the existing counter software required constant connectivity.",
    solution: [
      "Deployed an offline-first POS client with local queue sync when connectivity drops",
      "Built a centralized order management backend with reserve-on-confirm inventory locking",
      "Added shift open/close cash variance reporting visible to owners in real time",
    ],
    solutionNote:
      "Offline counter transactions carry idempotency keys so reconnections never double-deduct stock or duplicate receipts.",
    result: [
      "Eliminated out-of-stock order cancellations across online and WhatsApp channels",
      "Cut nightly branch reporting from manual photos to instant close-of-shift summaries",
      "Kept counter billing running smoothly during local ISP outages",
    ],
    keyTakeaway:
      "Multi-channel retail breaks on inventory contention and connectivity—solve both at the data model before adding dashboards.",
  },
  {
    slug: "b2b-seo-ppc-crm-pipeline",
    title: "SEO, Paid Search & CRM Attribution",
    description:
      "Rebuilt technical SEO, dedicated PPC landing pages, and CRM lead routing so a B2B services firm could trace ad spend directly to closed contracts.",
    tag: "Digital Marketing & CRM",
    metric: "Full lead-to-revenue tracking across Google Ads & organic search",
    overview:
      "A commercial services company was running Google and Meta ads while managing leads across three personal WhatsApp numbers and an unindexed website.",
    problem: [
      "Paid traffic landed on a slow homepage with no campaign-specific offer or conversion tracking",
      "Service pages lacked indexable metadata and structured headings",
      "Sales had no visibility into which ad group or keyword produced signed quotes",
    ],
    rootCause:
      "Marketing campaigns and sales follow-up ran in disconnected silos—ad platforms optimized for raw clicks rather than qualified pipeline stages.",
    solution: [
      "Fixed technical SEO crawl structure, canonical tags, and service-level landing pages",
      "Wired form and call conversions directly into a custom CRM with UTM source capture",
      "Restructured Google Ads around high-intent commercial keywords and negative keyword lists",
    ],
    solutionNote:
      "Every CRM contact stores original acquisition metadata (UTM source, campaign, landing page) alongside quote history.",
    result: [
      "Shifted ad budget away from non-converting clicks toward high-margin enquiries",
      "Ensured every incoming enquiry received an assigned owner and follow-up date",
      "Delivered weekly reporting tying cost-per-lead directly to closed revenue",
    ],
    keyTakeaway:
      "Digital marketing scales fastest when landing pages, tracking, and CRM follow-up are engineered as one system.",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getAllCaseStudies(): CaseStudy[] {
  return caseStudies;
}
