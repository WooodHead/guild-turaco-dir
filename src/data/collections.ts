import type { BillingCycle } from "../lib/catalog";

export interface ComparePair {
  slug: string;
  a: string;
  b: string;
  title: string;
  focus: string;
}

export interface BudgetScenario {
  slug: string;
  title: string;
  members: number;
  paidMembers: number;
  gmvMo: number;
  cycle: BillingCycle;
  persona: string;
}

export interface GuideMeta {
  slug: string;
  titleEn: string;
  titleZh: string;
  summaryEn: string;
  summaryZh: string;
  publishedDate: string;
}

export const COMPARE_PAIRS: ComparePair[] = [
  { slug: "circle-vs-skool", a: "circle", b: "skool", title: "Circle vs Skool", focus: "$89/mo 0% fee vs $9 (+10%) or $99 (+2.9%) Skool" },
  { slug: "circle-vs-mightynetworks", a: "circle", b: "mightynetworks", title: "Circle vs Mighty Networks", focus: "$89/$199 Circle vs $79/$209 Mighty annual tiers" },
  { slug: "circle-vs-bettermode", a: "circle", b: "bettermode", title: "Circle vs Bettermode", focus: "Creator community vs $149/$1,500 customer hub" },
  { slug: "circle-vs-heartbeat", a: "circle", b: "heartbeat", title: "Circle vs Heartbeat", focus: "$89/$199 Circle vs $40/$124 annual Heartbeat" },
  { slug: "circle-vs-kajabi", a: "circle", b: "kajabi", title: "Circle vs Kajabi", focus: "Community-first vs $143/$199/$399 all-in-one suite" },
  { slug: "circle-vs-discourse-oss", a: "circle", b: "discourse-oss", title: "Circle vs Discourse", focus: "$89/mo SaaS vs GPL-2.0 self-hosted forum" },
  { slug: "skool-vs-mightynetworks", a: "skool", b: "mightynetworks", title: "Skool vs Mighty Networks", focus: "Simple $9/$99 (+fees) vs $79/$209 Mighty Cohost" },
  { slug: "skool-vs-podia", a: "skool", b: "podia", title: "Skool vs Podia", focus: "2.9%–10% Skool fees vs $42/$84 Podia tiers" },
  { slug: "skool-vs-kajabi", a: "skool", b: "kajabi", title: "Skool vs Kajabi", focus: "Low entry $9 + 10% vs $143/mo 0% revenue share" },
  { slug: "skool-vs-heartbeat", a: "skool", b: "heartbeat", title: "Skool vs Heartbeat", focus: "Gamified courses vs $40/$124 flat community chat" },
  { slug: "mightynetworks-vs-kajabi", a: "mightynetworks", b: "kajabi", title: "Mighty Networks vs Kajabi", focus: "$79 Starter vs $143 Basic digital business suite" },
  { slug: "mightynetworks-vs-bettermode", a: "mightynetworks", b: "bettermode", title: "Mighty Networks vs Bettermode", focus: "Creator spaces vs $149/$1,500 brand community" },
  { slug: "ghost-oss-vs-memberful", a: "ghost-oss", b: "memberful", title: "Ghost vs Memberful", focus: "MIT self-hosted ($0) vs $49/mo Memberful add-on" },
  { slug: "ghost-oss-vs-memberstack", a: "ghost-oss", b: "memberstack", title: "Ghost vs Memberstack", focus: "MIT self-hosted ($0) vs $25 (+4% fee) Webflow auth" },
  { slug: "memberstack-vs-memberspace", a: "memberstack", b: "memberspace", title: "Memberstack vs MemberSpace", focus: "$25 (+4% fee) Webflow gating vs hosted membership" },
  { slug: "memberstack-vs-memberful", a: "memberstack", b: "memberful", title: "Memberstack vs Memberful", focus: "Webflow membership vs $49/mo publisher paywall" },
  { slug: "lifterlms-vs-suremembers", a: "lifterlms", b: "suremembers", title: "LifterLMS vs SureMembers", focus: "$199/yr course suite vs $69/$99 WordPress access" },
  { slug: "podia-vs-kajabi", a: "podia", b: "kajabi", title: "Podia vs Kajabi", focus: "$42/$84/$150 Podia vs $143/$199/$399 Kajabi" },
  { slug: "podia-vs-teachable", a: "podia", b: "teachable", title: "Podia vs Teachable", focus: "Mover $42 (+5%) vs Teachable $29/$69 tiers" },
  { slug: "teachable-vs-uscreen", a: "teachable", b: "uscreen", title: "Teachable vs Uscreen", focus: "Course checkout vs $49/$149 video membership" },
  { slug: "kajabi-vs-uscreen", a: "kajabi", b: "uscreen", title: "Kajabi vs Uscreen", focus: "Coaching + email vs Netflix-style video apps" },
  { slug: "discourse-oss-vs-flarum-oss", a: "discourse-oss", b: "flarum-oss", title: "Discourse vs Flarum", focus: "GPL-2.0 mature forum vs MIT lightweight PHP" },
  { slug: "discourse-oss-vs-nodebb-oss", a: "discourse-oss", b: "nodebb-oss", title: "Discourse vs NodeBB", focus: "Ruby/Rails forum vs GPL-3.0 real-time Node.js" },
  { slug: "discourse-oss-vs-phpbb-oss", a: "discourse-oss", b: "phpbb-oss", title: "Discourse vs phpBB", focus: "GPL-2.0 modern Rails vs GPL-2.0 classic PHP forum" },
  { slug: "flarum-oss-vs-nodebb-oss", a: "flarum-oss", b: "nodebb-oss", title: "Flarum vs NodeBB", focus: "MIT modern forum vs GPL-3.0 real-time chat forum" },
  { slug: "apache-answer-oss-vs-forem-oss", a: "apache-answer-oss", b: "forem-oss", title: "Apache Answer vs Forem", focus: "Apache-2.0 Q&A hub vs AGPL-3.0 dev community" },
  { slug: "zulip-oss-vs-element-web-oss", a: "zulip-oss", b: "element-web-oss", title: "Zulip vs Element", focus: "Apache-2.0 threaded chat vs AGPL-3.0 Matrix" },
  { slug: "mastodon-oss-vs-lemmy-oss", a: "mastodon-oss", b: "lemmy-oss", title: "Mastodon vs Lemmy", focus: "AGPL-3.0 microblog vs federated link forum" },
  { slug: "wildapricot-vs-joinit", a: "wildapricot", b: "joinit", title: "WildApricot vs Join It", focus: "$56.10/$59.40 club tiers vs $26/$89/$179 Join It" },
  { slug: "joinit-vs-civicrm-oss", a: "joinit", b: "civicrm-oss", title: "Join It vs CiviCRM", focus: "SaaS membership renewals vs AGPL-3.0 nonprofit CRM" },
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  { slug: "new-launch-0gmv-annual", title: "Pre-launch · 50 members · $0 GMV", members: 50, paidMembers: 0, gmvMo: 0, cycle: "annual", persona: "Testing community setup before paid members join" },
  { slug: "solo-1k-gmv-annual", title: "Creator start · 200 members · $1k GMV", members: 200, paidMembers: 20, gmvMo: 1000, cycle: "annual", persona: "Comparing Skool $9+10% vs Circle $89 flat" },
  { slug: "solo-1k-gmv-monthly", title: "Creator start · $1k GMV (monthly)", members: 200, paidMembers: 20, gmvMo: 1000, cycle: "monthly", persona: "Month-to-month flexibility for new paid group" },
  { slug: "growth-3k-gmv-annual", title: "Side business · $3k GMV (annual)", members: 350, paidMembers: 60, gmvMo: 3000, cycle: "annual", persona: "Break-even check where % fees pass flat tiers" },
  { slug: "squad-5k-gmv-annual", title: "Default community · 500 mem · $5k GMV", members: 500, paidMembers: 100, gmvMo: 5000, cycle: "annual", persona: "Benchmark mix comparing Circle, Skool, Podia & Outseta" },
  { slug: "squad-5k-gmv-monthly", title: "Default community · $5k GMV (mo)", members: 500, paidMembers: 100, gmvMo: 5000, cycle: "monthly", persona: "Checking annual discount savings on $5k/mo GMV" },
  { slug: "pro-10k-gmv-annual", title: "Paid guild · 1,000 mem · $10k GMV", members: 1000, paidMembers: 200, gmvMo: 10000, cycle: "annual", persona: "Skool 2.9% ($389) vs Circle/Kajabi 0% fee math" },
  { slug: "pro-10k-gmv-monthly", title: "Paid guild · $10k GMV (monthly)", members: 1000, paidMembers: 200, gmvMo: 10000, cycle: "monthly", persona: "Monthly subscription + fee cash-flow view" },
  { slug: "scale-25k-gmv-annual", title: "Cohort brand · 2,500 mem · $25k GMV", members: 2500, paidMembers: 500, gmvMo: 25000, cycle: "annual", persona: "Revenue-share drag vs Kajabi Growth or Mighty" },
  { slug: "scale-50k-gmv-annual", title: "Education org · $50k GMV (annual)", members: 5000, paidMembers: 1000, gmvMo: 50000, cycle: "annual", persona: "0% fee platforms save $1k+/mo over % tiers" },
  { slug: "enterprise-100k-gmv-annual", title: "High volume · $100k GMV (annual)", members: 10000, paidMembers: 2000, gmvMo: 100000, cycle: "annual", persona: "Showing pure % fee scaling at 6-figure MRR" },
  { slug: "newsletter-500-gmv-annual", title: "Paid newsletter · $500 GMV (annual)", members: 800, paidMembers: 50, gmvMo: 500, cycle: "annual", persona: "Ghost MIT self-host vs Memberful & Outseta" },
  { slug: "newsletter-4k-gmv-annual", title: "Media pub · $4k GMV (annual)", members: 4000, paidMembers: 400, gmvMo: 4000, cycle: "annual", persona: "Comparing Memberstack 4% vs fixed MemberPress" },
  { slug: "b2b-forum-0gmv-annual", title: "Free SaaS forum · 2,000 users · $0 GMV", members: 2000, paidMembers: 0, gmvMo: 0, cycle: "annual", persona: "Discourse/Flarum/Answer OSS vs Bettermode" },
  { slug: "b2b-forum-10k-annual", title: "Support hub · 10,000 users · $0 GMV", members: 10000, paidMembers: 0, gmvMo: 0, cycle: "annual", persona: "Pure customer-support forums without paid dues" },
  { slug: "assoc-100-members-annual", title: "Local club · 100 dues members", members: 100, paidMembers: 100, gmvMo: 1500, cycle: "annual", persona: "WildApricot vs Join It vs CiviCRM renewals" },
  { slug: "assoc-500-members-annual", title: "Trade assoc · 500 members · $8k GMV", members: 500, paidMembers: 500, gmvMo: 8000, cycle: "annual", persona: "Comparing association renewal suites vs SaaS" },
  { slug: "assoc-2k-members-annual", title: "Pro society · 2,000 members · $20k", members: 2000, paidMembers: 2000, gmvMo: 20000, cycle: "annual", persona: "Evaluating flat association fees at scale" },
  { slug: "video-mem-2k-annual", title: "Video membership · $2k GMV (annual)", members: 300, paidMembers: 80, gmvMo: 2000, cycle: "annual", persona: "Uscreen Starter vs Podia Shaker & Kajabi" },
  { slug: "video-mem-15k-annual", title: "Fitness studio · $15k GMV (annual)", members: 1500, paidMembers: 600, gmvMo: 15000, cycle: "annual", persona: "Video library app vs flat creator community" },
  { slug: "webflow-mem-2500-annual", title: "Webflow gated · $2.5k GMV (annual)", members: 600, paidMembers: 120, gmvMo: 2500, cycle: "annual", persona: "Memberstack 4% vs Outseta 2% vs flat hubs" },
  { slug: "webflow-mem-12k-annual", title: "SaaS portal · $12k GMV (annual)", members: 2000, paidMembers: 400, gmvMo: 12000, cycle: "annual", persona: "When to upgrade Memberstack or Outseta tier" },
  { slug: "oss-migrate-20k-annual", title: "OSS migration · $20k GMV (annual)", members: 3000, paidMembers: 500, gmvMo: 20000, cycle: "annual", persona: "Self-hosted Ghost + Discourse vs $199+ SaaS" },
  { slug: "lean-cohort-1500-annual", title: "Small cohort · $1.5k GMV (annual)", members: 120, paidMembers: 30, gmvMo: 1500, cycle: "annual", persona: "Heartbeat annual vs Skool Hobby vs Podia" },
];

export const GUIDES: GuideMeta[] = [
  {
    slug: "community-platforms-and-cohorts-pricing-2026",
    titleEn: "2026 Community Platforms & Cohort Software Pricing Guide",
    titleZh: "2026 在线社区与训练营社群平台定价指南",
    summaryEn: "Flat subscriptions vs revenue share across Circle ($89/$199/$419), Skool ($9+10% / $99+2.9%), Mighty Networks ($79/$209/$419), Heartbeat ($40/$124), Bettermode ($149/$1,500), Kajabi ($143/$199/$399), Podia, Teachable, and Uscreen.",
    summaryZh: "拆解 Circle、Skool、Mighty Networks、Heartbeat、Bettermode、Kajabi、Podia、Teachable 与 Uscreen 的月费与抽成。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "membership-sites-and-transaction-fees-2026",
    titleEn: "2026 Membership Sites & GMV Transaction Fee Break-Even Guide",
    titleZh: "2026 付费会员站与交易抽成盈亏平衡指南",
    summaryEn: "Exact break-even math across Ghost ($0 MIT / $15–$199 hosted), Memberstack ($25+4%), Memberful ($49), SureMembers, LifterLMS, and FluentCommunity from $0 to $50k/mo GMV.",
    summaryZh: "计算从 $0 到 $50k 月交易额下 Ghost、Memberstack、Memberful、SureMembers 与 LifterLMS 的真实总支出。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "forums-and-association-software-pricing-2026",
    titleEn: "2026 Customer Forums & Association Software Pricing Guide",
    titleZh: "2026 客户论坛与协会管理系统定价指南",
    summaryEn: "Compare WildApricot ($56.10/$59.40), Join It ($26/$89/$179), Discourse, Flarum, NodeBB, phpBB, Apache Answer, and CiviCRM.",
    summaryZh: "对比 WildApricot、Join It、Discourse、Flarum、NodeBB、phpBB 与 CiviCRM 的托管及开源费用。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "open-source-community-and-forum-audit-2026",
    titleEn: "2026 Open-Source Community & Forum SPDX Audit",
    titleZh: "2026 开源社区、论坛与会员系统 SPDX 许可核验报告",
    summaryEn: "All 16 active clean-SPDX repositories (280,665 combined stars) plus 6 excluded NOASSERTION projects including Rocket.Chat, mattermost, and humhub.",
    summaryZh: "核验 16 个活跃且明确 SPDX 许可的开源项目（合计 280,665 星标）及 6 个排除项目。",
    publishedDate: "2026-12-25",
  },
];
