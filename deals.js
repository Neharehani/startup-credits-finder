const STARTUP_DEALS = [
  // ==========================================
  // 1. CLOUD INFRASTRUCTURE
  // ==========================================
  {
    id: 1,
    company: "AWS Activate",
    category: "Cloud",
    headline: "$1K self-funded • up to $200K via provider",
    summary: "Founders tier offers $1,000 for bootstrapped startups; Portfolio tier grants up to $100K–$200K via an Activate Provider (VC, accelerator) Org ID.",
    link: "https://aws.amazon.com/activate/",
    verifiedDate: "2026-12-08",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "AWS",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 200000
  },
  {
    id: 2,
    company: "Google Cloud for Startups",
    category: "Cloud",
    headline: "$2K self-funded • up to $200K (AI-first up to $350K)",
    summary: "Start tier provides $2,000 over 2 years without institutional funding; Scale tier offers up to $200K (or $350K for AI startups) with VC/accelerator backing.",
    link: "https://cloud.google.com/startup",
    verifiedDate: "2026-12-08",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "Google Cloud",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 350000
  },
  {
    id: 3,
    company: "Microsoft for Startups Founders Hub",
    category: "Cloud",
    headline: "$1K–$5K self-funded • up to $150K Azure + OpenAI",
    summary: "No VC funding required to start. Unlocks progressive Azure cloud credits, OpenAI API credits, GitHub Enterprise, and LinkedIn tools as you hit milestones.",
    link: "https://www.microsoft.com/en-us/startups",
    verifiedDate: "2026-12-08",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "Azure",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 150000
  },
  {
    id: 4,
    company: "Alibaba Cloud Startup Catalyst",
    category: "Cloud",
    headline: "$3K–$10K baseline • up to $120K via VC/ecosystem partner",
    summary: "Strong APAC footprint (Singapore, SEA, China). Includes cloud infrastructure credits, technical architecture support, and Model Studio AI token allotments.",
    link: "https://www.alibabacloud.com/startup",
    verifiedDate: "2026-12-05",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "Alibaba Cloud",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India"],
    maxNumericValue: 120000
  },
  {
    id: 5,
    company: "DigitalOcean Hatch",
    category: "Cloud",
    headline: "Up to $10,000 in infrastructure credits for 12 months",
    summary: "Designed for developer-led startups needing simple droplets, managed Kubernetes, and GPU instances. Requires accelerator, incubator, or VC partner referral.",
    link: "https://www.digitalocean.com/hatch",
    verifiedDate: "2026-11-22",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed"],
    eligibleBacking: ["Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 10000
  },

  // ==========================================
  // 2. SECURITY & EDGE NETWORKING
  // ==========================================
  {
    id: 6,
    company: "Cloudflare for Startups",
    category: "Security",
    headline: "$10K self-funded • up to $350K via partner + free WAF/DDoS",
    summary: "Includes free Enterprise DDoS, WAF, and bot protection on all tiers, plus $10K (bootstrapped) to $350K (VC/accelerator-backed) in Workers, Pages, and R2 credits.",
    link: "https://www.cloudflare.com/startups/",
    verifiedDate: "2026-12-08",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 350000
  },
  {
    id: 25,
    company: "Vanta for Startups",
    category: "Security",
    headline: "Up to $1,000–$3,000 off SOC 2 / ISO 27001 compliance automation",
    summary: "Accelerates enterprise sales readiness by automating SOC 2, ISO 27001, and PDPA/GDPR compliance evidence collection.",
    link: "https://www.vanta.com/startups",
    verifiedDate: "2026-11-18",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 3000
  },

  // ==========================================
  // 3. AI MODELS & FOUNDATION APIS
  // ==========================================
 {
    id: 7,
    company: "Claude Startups (Anthropic)",
    category: "AI Models",
    headline: "$1K API + 1 yr Claude Team (Bootstrapped) • up to $100K (VC-backed) [Cohort Full]",
    summary: "Expanded Oct 2026 to include bootstrapped startups (<5 yrs old) with $1K Console API credits + 5 Claude Team seats for 1 yr, plus up to $100K via partner VCs. Note: Applications currently paused ('cohort full').",
    link: "https://claude.com/programs/startups",
    verifiedDate: "2026-12-08",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 100000
  },
 {
    id: 8,
    company: "OpenAI for Startups",
    category: "AI Models",
    headline: "API credits + rate limit upgrades (Partner VC / Accelerator referral code required)",
    summary: "No public self-serve application; exact dollar amount is unpublished (typically $1K–$2.5K+ via partner VCs like YC, Sequoia, a16z, Thrive). Bootstrapped founders can access OpenAI models via Microsoft Founders Hub instead.",
    link: "https://openai.com/business/why-openai/startups/",
    verifiedDate: "2026-12-08",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 2500
  },
  {
    id: 9,
    company: "Alibaba Cloud Model Studio (Qwen API)",
    category: "AI Models",
    headline: "1M free tokens per Qwen model + startup credit top-ups",
    summary: "Hosted API access to Qwen-Max, Qwen-Plus, and Qwen-Coder via Singapore & international endpoints. New accounts get free token quotas per model family.",
    link: "https://www.alibabacloud.com/product/modelstudio",
    verifiedDate: "2026-12-06",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 5000
  },
  {
    id: 10,
    company: "DeepSeek API (Developer & Startup Tier)",
    category: "AI Models",
    headline: "5M free starter tokens • ~90% lower per-token cost than US frontier APIs",
    summary: "No dedicated multi-thousand-dollar grant program, but offers free starter token grants and ultra-low off-peak API pricing with OpenAI-compatible SDKs.",
    link: "https://platform.deepseek.com/",
    verifiedDate: "2026-12-04",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 1000
  },
  {
    id: 11,
    company: "Moonshot AI (Kimi) & Zhipu AI (GLM) Open Platforms",
    category: "AI Models",
    headline: "Free developer token grants + enterprise startup incubation credits",
    summary: "Both platforms offer free initial API credit vouchers upon registration and custom startup credit packages for AI-native apps building in APAC/China.",
    link: "https://platform.moonshot.ai/",
    verifiedDate: "2026-11-18",
    sourceStatus: "Secondary source",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore"],
    maxNumericValue: 2000
  },
  {
    id: 12,
    company: "ElevenLabs Grants",
    category: "AI Models",
    headline: "33M free characters (~$4,000+ value) for 12 months",
    summary: "Free Scale-tier voice AI, text-to-speech, and conversational audio API credits for early-stage startups with fewer than 25 employees.",
    link: "https://elevenlabs.io/startup-grants",
    verifiedDate: "2026-11-25",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 4000
  },

  // ==========================================
  // 4. SALES & SUPPORT (CRM & GTM)
  // ==========================================
  {
    id: 13,
    company: "HubSpot for Startups",
    category: "Sales & Support",
    headline: "30% off (Bootstrapped) • up to 90% off (VC/Accelerator)",
    summary: "Year-1 discount on HubSpot CRM, Sales Hub, and Marketing Hub (drops to 50% Year 2, 25% ongoing). Bootstrapped startups under $2M funding qualify for 30% off.",
    link: "https://www.hubspot.com/startups",
    verifiedDate: "2026-12-02",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 18000
  },
  {
    id: 14,
    company: "Salesforce Startup Program (Launch / Pro Suite)",
    category: "Sales & Support",
    headline: "Free Starter Suite for up to 10 users • steep Year-1 CRM discounts",
    summary: "Includes free CRM licenses for small teams, discounted Sales/Service Cloud seats, Slack Pro credits, and AppExchange GTM mentorship.",
    link: "https://www.salesforce.com/solutions/small-business-solutions/startups/",
    verifiedDate: "2026-11-20",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 12000
  },
  {
    id: 15,
    company: "Intercom Early Stage Program",
    category: "Sales & Support",
    headline: "90% off Intercom + Fin AI Agent for Year 1 (~$12,000+ value)",
    summary: "Full access to Intercom's customer messaging suite and Fin AI support bot at 90% off in Year 1 (50% Year 2). Must have <$1M raised and <5 employees.",
    link: "https://www.intercom.com/early-stage",
    verifiedDate: "2026-11-28",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 12000
  },
  {
    id: 16,
    company: "Zendesk for Startups",
    category: "Sales & Support",
    headline: "6 months free Zendesk Suite + Sales CRM (up to $10,000 value)",
    summary: "Free omnichannel customer support ticketing and help center for 6 months. Open to new Zendesk customers up to Series B with <100 employees.",
    link: "https://www.zendesk.com/campaign/startups/",
    verifiedDate: "2026-11-15",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 10000
  },

  // ==========================================
  // 5. DATABASES & DATA ANALYTICS
  // ==========================================
  {
    id: 17,
    company: "Databricks Startup Program",
    category: "Data & Analytics",
    headline: "Up to $200K (VC-backed) • $1K self-funded (Neon Postgres)",
    summary: "Credits across Databricks Data Intelligence Platform and Neon serverless Postgres. Self-funded startups under $1M raised qualify for a smaller Neon allotment.",
    link: "https://www.databricks.com/company/startups",
    verifiedDate: "2026-12-08",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 200000
  },
  {
    id: 18,
    company: "Snowflake for Startups",
    category: "Data & Analytics",
    headline: "Amount not published (partner-dependent $10K–$75K reported)",
    summary: "Snowflake provides Data Cloud credits and co-marketing to early-stage startups building data-intensive apps, but exact credit amounts vary by VC/cloud partner.",
    link: "https://www.snowflake.com/en/solutions/industries/startups/",
    verifiedDate: "2026-11-10",
    sourceStatus: "Sources conflict",
    cloudEcosystem: "All",
    eligibleStages: ["Seed", "Series A"],
    eligibleBacking: ["Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 25000
  },
  {
    id: 19,
    company: "MongoDB for Startups",
    category: "Databases",
    headline: "$500 self-funded • up to $5,000 via partner",
    summary: "MongoDB Atlas cloud database credits plus 1-on-1 schema & architecture reviews. Must be privately held, <5 years old, and pre-Series A.",
    link: "https://www.mongodb.com/startups",
    verifiedDate: "2026-12-01",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 5000
  },
  {
    id: 20,
    company: "Supabase Startup Credits",
    category: "Databases",
    headline: "$300 self-funded • up to $3,000 via partner accelerators",
    summary: "Credits for managed Postgres, Auth, Edge Functions, and pgvector AI embeddings. Open to early-stage startups launching new production apps.",
    link: "https://supabase.com/partners/integrations",
    verifiedDate: "2026-11-19",
    sourceStatus: "Secondary source",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 3000
  },
  {
    id: 21,
    company: "Mixpanel for Startups",
    category: "Data & Analytics",
    headline: "1 year free Growth Plan (up to $50,000 in event credits)",
    summary: "Product analytics, funnels, retention tracking, and session replay free for 12 months. Startup must be <5 years old with <$8M in total funding.",
    link: "https://mixpanel.com/startups/",
    verifiedDate: "2026-11-27",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 50000
  },

  // ==========================================
  // 6. DEV TOOLS
  // ==========================================
  {
    id: 22,
    company: "PostHog for Startups",
    category: "Dev Tools",
    headline: "$50,000 in product analytics, session replay & feature flags",
    summary: "Generous 12-month credit grant plus free merch. Open to both bootstrapped and funded startups under $5M raised and <2 years old.",
    link: "https://posthog.com/startups",
    verifiedDate: "2026-12-03",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 50000
  },
  {
    id: 23,
    company: "GitHub for Startups",
    category: "Dev Tools",
    headline: "20 seats of GitHub Enterprise free for 12 months (~$5,000 value)",
    summary: "Includes GitHub Enterprise Cloud, Advanced Security features, and 50% off in Year 2. Requires affiliation with an approved accelerator, incubator, or VC.",
    link: "https://github.com/enterprise/startups",
    verifiedDate: "2026-11-24",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 5000
  },
  {
    id: 24,
    company: "Datadog for Startups",
    category: "Dev Tools",
    headline: "Up to $100,000 in cloud monitoring & APM credits for 1 year",
    summary: "Covers infrastructure monitoring, log management, APM, and LLM observability. Requires referral through a partner VC, accelerator, or incubator.",
    link: "https://www.datadoghq.com/partner/datadog-for-startups/",
    verifiedDate: "2026-11-21",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Seed", "Series A"],
    eligibleBacking: ["Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 100000
  },

  // ==========================================
  // 7. PRODUCTIVITY, FINANCE & LEGAL
  // ==========================================
  {
    id: 26,
    company: "Notion for Startups",
    category: "Productivity",
    headline: "Up to 6 months free Plus Plan + Notion AI (~$6,000+ value)",
    summary: "Unlimited Notion AI and Plus workspace for up to 6 months (3 months self-funded; 6 months via partner). Must be a new Notion customer with <100 employees.",
    link: "https://www.notion.so/startups",
    verifiedDate: "2026-12-04",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed", "Series A"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 6000
  },
  {
    id: 27,
    company: "Stripe Atlas & Payments",
    category: "Finance & Legal",
    headline: "$50,000 in fee-free payment processing + $100 off incorporation",
    summary: "Waives Stripe processing fees on your first $50K in customer volume (worth ~$1,500–$2,500) plus discounts on incorporation, tax, and legal templates.",
    link: "https://stripe.com/atlas",
    verifiedDate: "2026-12-01",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed"],
    eligibleBacking: ["Bootstrapped", "Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 2500
  },
  {
    id: 28,
    company: "Deel for Startups",
    category: "Finance & Legal",
    headline: "Up to 3 months free EOR / contractor payroll + $1,500 credits",
    summary: "Hire global contractors or full-time employees across 150+ countries without setting up local entities. Available via partner VCs, accelerators, and perks hubs.",
    link: "https://www.deel.com/startups/",
    verifiedDate: "2026-11-16",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Seed", "Series A"],
    eligibleBacking: ["Accelerator", "VC-backed"],
    eligibleRegions: ["Global", "Singapore", "India", "US"],
    maxNumericValue: 4500
  },

  // ==========================================
  // 8. REGIONAL GRANTS (SINGAPORE & INDIA)
  // ==========================================
  {
    id: 29,
    company: "Startup SG Founder / Tech (EnterpriseSG)",
    category: "Grants (Regional)",
    headline: "S$50,000 startup grant (Singapore Pte Ltd)",
    summary: "Provides S$50K co-matching grant and venture building mentorship for first-time founders incorporating in Singapore via Accredited Mentor Partners (AMPs).",
    link: "https://www.startupsg.gov.sg/",
    verifiedDate: "2026-12-05",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed"],
    eligibleBacking: ["Bootstrapped", "Accelerator"],
    eligibleRegions: ["Singapore"],
    maxNumericValue: 37000
  },
  {
    id: 30,
    company: "Startup India Seed Fund Scheme (SISFS)",
    category: "Grants (Regional)",
    headline: "Up to ₹20L grant + ₹50L convertible/debt (DPIIT India)",
    summary: "Financial assistance for proof-of-concept, prototype development, and market entry for DPIIT-recognized Indian startups <2 years old via approved incubators.",
    link: "https://seedfund.startupindia.gov.in/",
    verifiedDate: "2026-12-05",
    sourceStatus: "Provider page checked",
    cloudEcosystem: "All",
    eligibleStages: ["Idea / Pre-seed", "Seed"],
    eligibleBacking: ["Bootstrapped", "Accelerator"],
    eligibleRegions: ["India"],
    maxNumericValue: 60000
  }
];

const STACKING_GUIDES = [
  {
    title: "The $0 Bootstrapped AI & Cloud Stack (No VC Needed)",
    totalValue: "~$25,000+ in Day-1 Credits",
    badge: "Bootstrapped Friendly",
    steps: [
      "1. Apply to Microsoft Founders Hub first ($1K–$5K immediate Azure + OpenAI API credits using just LinkedIn verification—no VC required).",
      "2. Claim Cloudflare for Startups ($10K bootstrapped tier + free Enterprise DDoS/WAF) and Google Cloud Start ($2,000) or AWS Activate Founders ($1,000).",
      "3. Use Alibaba Cloud Model Studio (1M free tokens per Qwen model) or DeepSeek API (5M free tokens) for low-cost background AI tasks.",
      "4. Layer PostHog ($50K analytics credits) + MongoDB ($500) + Notion (3 months free) so observability, DB, and docs cost $0 in Year 1."
    ]
  },
  {
    title: "Multi-Cloud + LLM Stacking Strategy (Seed / Accelerator)",
    totalValue: "Up to $400,000+ Combined",
    badge: "Accelerator / VC-Backed",
    steps: [
      "1. Run your primary production workload on your preferred cloud (AWS $100K–$200K or GCP up to $350K for AI startups) using your VC/Accelerator Org ID.",
      "2. Apply separately to Anthropic Startup Program ($25,000 Claude API credits) and Microsoft Founders Hub ($150K Azure/OpenAI) so LLM token burn never eats into your primary cloud compute credits.",
      "3. Use HubSpot for Startups (75–90% off Year 1) or Intercom Early Stage (90% off) to set up enterprise GTM and support workflows before raising Series A."
    ]
  },
  {
    title: "APAC Founder Grant + Cloud Double-Dip (Singapore & India)",
    totalValue: "S$50K / ₹70L + Cloud Credits",
    badge: "Regional Playbook",
    steps: [
      "1. Apply for Startup SG Founder (S$50K) or Startup India Seed Fund (up to ₹20L grant) BEFORE closing a priced equity round, as equity financing can disqualify early-stage grant applications.",
      "2. Once accepted into an Accredited Mentor Partner (Singapore) or Incubator (India), use that affiliation as your 'Activate Provider' to unlock the higher $25K–$100K tiers on AWS, GCP, and Alibaba Cloud."
    ]
  }
];
