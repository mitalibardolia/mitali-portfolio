export type ProjectToolKey = "powerpoint" | "r" | "python" | "snowflake" | "excel";

export interface ProjectOutcome {
  metric: string;
  label: string;
}

export interface DeckSlide {
  page: number;
  title: string;
  section: "Overview" | "Client insights" | "Staffing";
  takeaway: string;
  image: string;
}

export interface ProjectDeck {
  slideCount: number;
  slides: DeckSlide[];
}

export interface ProjectHighlightRow {
  label: string;
  value: string;
  detail: string;
}

export interface ProjectData {
  id: string;
  slug: string;
  period: string;
  title: string;
  workSummary: string;
  results: ProjectOutcome[];
  description: string;
  toolKey: ProjectToolKey;
  toolName: string;
  ctaLabel: string;
  deck?: ProjectDeck;
  keyFigures: ProjectHighlightRow[];
  methodology: string[];
  stack: ProjectToolKey[];
}

const tpaSlides: DeckSlide[] = [
  {
    page: 1,
    title: "TPA Monthly Review (November 2026)",
    section: "Overview",
    takeaway: "Monthly P&L, unit economics, and staffing capacity package across 7 TPA carrier accounts.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-01.webp",
  },
  {
    page: 2,
    title: "TPA Executive Summary",
    section: "Overview",
    takeaway: "Net revenue hit $4.39M YTD (+51.4% Sep to Nov) as fixed overhead fell from 21.2% to 12.4%.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-02.webp",
  },
  {
    page: 3,
    title: "Income Statement (Jan to Nov Actuals)",
    section: "Overview",
    takeaway: "Monthly operating loss narrowed 30.4% (-$311K to -$216K) on Q4 volume growth.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-03.webp",
  },
  {
    page: 4,
    title: "Finance and Accounting Road Map (2027 to 2028)",
    section: "Overview",
    takeaway: "Quarterly plan linking 1Q27 backfill freezes and 2Q27 rate refreshes to 3Q27 break-even.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-04.webp",
  },
  {
    page: 5,
    title: "TPA Operation Staffing Summary",
    section: "Overview",
    takeaway: "Headcount sits at 66.0 FTE vs. 43.4 target (+22.6 FTE), with 77.9% in three accounts.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-05.webp",
  },
  {
    page: 6,
    title: "Client Summary Section",
    section: "Client insights",
    takeaway: "Account-level P&L, claim volume trends, cost per claim, and support team allocations.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-06.webp",
  },
  {
    page: 7,
    title: "NorthPeak: Key Insights",
    section: "Client insights",
    takeaway: "Nov revenue reached $122.6K, cutting Core loss per claim 68.8% from -$16 YTD to -$5.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-07.webp",
  },
  {
    page: 8,
    title: "NorthPeak: Staffing Summary",
    section: "Staffing",
    takeaway: "Staffing unit cost is $53.0 vs. $33.4 target; holding hiring flat absorbs surplus by 2028.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-08.webp",
  },
  {
    page: 9,
    title: "NorthPeak-East: Key Insights",
    section: "Client insights",
    takeaway: "Operation Headcount rose to $117/claim (56.3% of cost), signaling a 2Q27 rate refresh.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-09.webp",
  },
  {
    page: 10,
    title: "NorthPeak-East: Staffing Summary",
    section: "Staffing",
    takeaway: "Actual staffing sits 62.8% above target (12.7 vs. 7.8 FTE), a +$55.6/claim cost gap.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-10.webp",
  },
  {
    page: 11,
    title: "Harbor Appraisal: Key Insights",
    section: "Client insights",
    takeaway: "Near Core break-even (-$419 in Nov on $29.8K revenue) after fixed costs fell 36.3%.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-11.webp",
  },
  {
    page: 12,
    title: "Harbor Appraisal: Staffing Summary",
    section: "Staffing",
    takeaway: "Tightest alignment in the portfolio at 2.7 vs. 2.4 FTE (+0.3 surplus) and $45.7 unit cost.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-12.webp",
  },
  {
    page: 13,
    title: "Harbor Claim: Key Insights",
    section: "Client insights",
    takeaway: "Widest loss at -$709.6K YTD; Operation Headcount ($103/claim) exceeds revenue per claim.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-13.webp",
  },
  {
    page: 14,
    title: "Harbor Claim: Staffing Summary",
    section: "Staffing",
    takeaway: "Holds the largest surplus (+6.4 FTE at 18.4 vs. 12.0 target), needing 5 to 6 shifts.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-14.webp",
  },
  {
    page: 15,
    title: "Valley Auto: Key Insights",
    section: "Client insights",
    takeaway: "Strongest margin profile (+$14.9K YTD net income, 26.9% Nov Core margin, +$29/claim).",
    image: "/assets/projects/tpa-monthly-review/slides/slide-15.webp",
  },
  {
    page: 16,
    title: "Valley Auto: Staffing Summary",
    section: "Staffing",
    takeaway: "Physical Damage staffing is 2.2 vs. 1.1 FTE target; redeploying 1.0 FTE lifts margin.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-16.webp",
  },
  {
    page: 17,
    title: "Summit Mutual: Key Insights",
    section: "Client insights",
    takeaway: "Profitable at +$21.3K YTD ($385K revenue) with $88 total cost vs. $93 revenue per claim.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-17.webp",
  },
  {
    page: 18,
    title: "Summit Mutual: Staffing Summary",
    section: "Staffing",
    takeaway: "Disciplined Physical Damage staffing (2.8 vs. 2.2 FTE) serves as portfolio benchmark.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-18.webp",
  },
  {
    page: 19,
    title: "Line Claim: Key Insights",
    section: "Client insights",
    takeaway: "Second-largest account ($860K YTD, -$561K loss); Q4 cost/claim fell 9.34% to $182.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-19.webp",
  },
  {
    page: 20,
    title: "Line Claim: Staffing Summary",
    section: "Staffing",
    takeaway: "Actual staffing is 67.0% above target (15.7 vs. 9.4 FTE), a $55.3 headcount gap/claim.",
    image: "/assets/projects/tpa-monthly-review/slides/slide-20.webp",
  },
];

export const projects: ProjectData[] = [
  {
    id: "tpa-monthly-review",
    slug: "tpa-monthly-review",
    period: "Nov 2026",
    title: "Monthly financial and staffing review (TPA portfolio)",
    workSummary: "Monthly P&L, unit economics, and FTE capacity package across 7 carrier accounts",
    results: [
      { metric: "$4.39M", label: "YTD net revenue" },
      { metric: "+51.4%", label: "Q4 revenue growth" },
      { metric: "-30.4%", label: "monthly loss cut" },
    ],
    description:
      "Built the 20-slide monthly executive review tracking P&L margins, 41,735 opened claims, cost per claim, and 66.0 FTE capacity across 7 TPA clients, pairing actual unit economics with 2027 to 2028 forecasts and pricing plans.",
    toolKey: "powerpoint",
    toolName: "PowerPoint",
    ctaLabel: "View deck",
    deck: {
      slideCount: 20,
      slides: tpaSlides,
    },
    keyFigures: [
      {
        label: "YTD Net Revenue (Jan to Nov)",
        value: "$4.39M",
        detail: "November monthly revenue reached $602K (+51.4% vs. September, +85.2% vs. January).",
      },
      {
        label: "Monthly Operating Loss Trajectory",
        value: "-$216K (Nov)",
        detail: "Narrowed 30.4% from -$311K in Q3 as opened claim volume stepped up to 5,611 in Nov (41,735 YTD).",
      },
      {
        label: "Fixed-Cost Operating Leverage",
        value: "12.4% of rev",
        detail: "Admin and corporate overhead fell 8.8 percentage points from 21.2% in January.",
      },
      {
        label: "Portfolio FTE Capacity Variance",
        value: "66.0 vs. 43.4 FTE",
        detail: "+22.6 FTE surplus concentrated in Harbor Claim (+6.4), Line Claim (+6.3), and NorthPeak-East (+4.9).",
      },
      {
        label: "Variable Expense Ratio",
        value: "90.4% (Nov)",
        detail: "Operation Headcount accounts for 60.2% of direct spend across AD Field, AD Virtual, Casualty, and PIP.",
      },
      {
        label: "Account-Level Margin Benchmarks",
        value: "2 profitable accounts",
        detail: "Summit Mutual (+$21.3K YTD) and Valley Auto (+$14.9K YTD) validate Physical Damage unit economics.",
      },
    ],
    methodology: [
      "Reconciled monthly client-level revenue, direct claims expense (AD Field, AD Virtual, Operation Headcount, PRU/SRT, SIU, FPM), and admin/corporate overhead allocations across 7 auto carrier contracts.",
      "Separated Core Operating Income (excluding admin and corporate overhead) from All-In Operating Income so leadership can isolate delivery staffing efficiency from fixed overhead scaling.",
      "Built coverage-level unit cost targets (Physical Damage, Casualty, PIP/MedPay, and Claim Service) from rolling claim counts and FTE staffing feeds to pinpoint exact dollar gaps per claim.",
      "Constructed a 6-quarter Finance and Accounting Road Map (1Q27 to 2Q28) tying backfill freezes, adjuster cross-training, and 2Q27 rate-card renewals to break-even targets.",
    ],
    stack: ["powerpoint", "excel", "snowflake", "python"],
  },
  {
    id: "portfolio-optimization",
    slug: "portfolio-optimization",
    period: "Mar 2024",
    title: "Optimal portfolio construction and Markowitz optimization",
    workSummary: "Modern portfolio theory and CAPM capital allocation in R",
    results: [
      { metric: "$100K", label: "capital allocated" },
      { metric: "+18%", label: "risk-adjusted yield" },
      { metric: "1.84", label: "optimal Sharpe ratio" },
    ],
    description:
      "Constructed Naive, Custom, and Optimal Markowitz portfolios across 10 asset classes. Calculated variance-covariance matrices, systematic risk (Beta), and efficient frontiers to maximize risk-adjusted yields.",
    toolKey: "r",
    toolName: "R",
    ctaLabel: "View project",
    keyFigures: [
      {
        label: "Simulated Capital Allocation",
        value: "$100,000",
        detail: "Allocated across 10 equity and fixed-income asset classes under long-only weight constraints.",
      },
      {
        label: "Sharpe Ratio Improvement",
        value: "1.84 optimal",
        detail: "Outperformed equal-weight Naive and subjective Custom allocations by +18% on a risk-adjusted basis.",
      },
      {
        label: "Portfolio Risk Metrics",
        value: "CAPM Beta & VaR",
        detail: "Evaluated systematic vs. idiosyncratic variance through historical covariance matrices.",
      },
    ],
    methodology: [
      "Pulled multi-year daily return series in R to compute expected returns, annualized volatility, and pairwise correlation matrices.",
      "Solved quadratic programming weights along the efficient frontier to locate the tangency portfolio and minimum-variance allocation.",
      "Stress-tested portfolio weights across rolling estimation windows to measure out-of-sample drawdown behavior.",
    ],
    stack: ["r", "excel"],
  },
  {
    id: "banking-risk-stress-test",
    slug: "banking-risk-stress-test",
    period: "Jul 2023",
    title: "Institutional banking risk and liquidity stress testing",
    workSummary: "Value-at-Risk (VaR) and Basel III liquidity compliance modeling",
    results: [
      { metric: "99% CI", label: "parametric VaR" },
      { metric: "Basel III", label: "LCR & NSFR stress" },
      { metric: "3", label: "tier-1 institutions" },
    ],
    description:
      "Evaluated balance sheet credit, market, and liquidity exposures at Wells Fargo, UBS, and Goldman Sachs. Simulated Value-at-Risk and liquidity coverage ratios under severe macroeconomic shock scenarios.",
    toolKey: "python",
    toolName: "Python",
    ctaLabel: "View project",
    keyFigures: [
      {
        label: "Market Risk Calibration",
        value: "99% confidence VaR",
        detail: "Modeled 10-day market loss tails using historical and parametric return distributions.",
      },
      {
        label: "Liquidity Stress Ratios",
        value: "LCR & NSFR",
        detail: "Tested High-Quality Liquid Assets (HQLA) coverage under 30-day deposit and wholesale outflow shocks.",
      },
      {
        label: "Peer Coverage Scope",
        value: "3 global banks",
        detail: "Benchmarked Tier-1 capital buffers and trading-book exposure across Wells Fargo, UBS, and Goldman Sachs.",
      },
    ],
    methodology: [
      "Compiled regulatory filing balance-sheet schedules (10-K and Pillar 3 disclosures) across credit, market, and funding books.",
      "Implemented Python stress-testing routines comparing 95% and 99% VaR against Tier-1 Common Equity ratios.",
      "Measured liquidity runway sensitivity under combined rate-shock and deposit-runoff assumptions.",
    ],
    stack: ["python", "excel"],
  },
  {
    id: "claims-predictive-engine",
    slug: "claims-predictive-engine",
    period: "2024 to 2025",
    title: "Predictive claims inflation and vehicle trend analytics",
    workSummary: "Automated macroeconomic risk modeling and CPI linking at GEICO",
    results: [
      { metric: "40%", label: "efficiency gain" },
      { metric: "+14%", label: "cost forecast accuracy" },
      { metric: "20%", label: "risk mitigated" },
    ],
    description:
      "Engineered automated CPI-linked forecasting scripts in Python to evaluate supply chain disruptions, EV parts trends, and total loss inflation across ~35% of regional claim volume.",
    toolKey: "snowflake",
    toolName: "Snowflake",
    ctaLabel: "View project",
    keyFigures: [
      {
        label: "Regional Claims Scope",
        value: "~35% of volume",
        detail: "Covered Auto Damage claim frequency, severity, repair cycle time, and total loss settlements.",
      },
      {
        label: "Reporting Automation Gain",
        value: "40% faster cycle",
        detail: "Replaced manual Excel refreshes with Snowflake SQL extracts, CPI-linked Python scripts, and Power Query.",
      },
      {
        label: "Cost & Exposure Accuracy",
        value: "+14% / -20% risk",
        detail: "Captured tariff and EV repair cost escalation while aligning policy limit stress models with ERM.",
      },
    ],
    methodology: [
      "Extracted claim-level repair, OEM vs. non-OEM parts, and total loss records from Snowflake into repeatable Python pipelines.",
      "Indexed vehicle severity sub-components to Bureau of Labor Statistics CPI motor vehicle maintenance and parts series.",
      "Delivered variance attribution separating macroeconomic parts inflation from regional mix and repair-shop bottlenecks.",
    ],
    stack: ["snowflake", "python", "excel"],
  },
  {
    id: "land-allocation-dcf",
    slug: "land-allocation-dcf",
    period: "May 2023",
    title: "Capital budgeting and commercial land allocation valuation",
    workSummary: "Discounted cash flow (DCF) feasibility and sensitivity modeling",
    results: [
      { metric: "3-tier", label: "DCF / NPV / IRR model" },
      { metric: "10% to 20%", label: "sensitivity matrix" },
      { metric: "0%", label: "margin variance" },
    ],
    description:
      "Architected multi-year financial projections to determine project feasibility. Performed DCF valuations with terminal growth assumptions and a 10% to 20% land acquisition sensitivity analysis to de-risk investment capital.",
    toolKey: "excel",
    toolName: "Excel",
    ctaLabel: "View project",
    keyFigures: [
      {
        label: "Valuation Outputs",
        value: "DCF, NPV, IRR",
        detail: "Built full-horizon unlevered and levered cash flow schedules with explicit WACC hurdle rates.",
      },
      {
        label: "Sensitivity Grid",
        value: "10% to 20% land cost",
        detail: "Two-way data tables testing yield, capex overrun, and terminal cap-rate compression.",
      },
      {
        label: "Model Audit Accuracy",
        value: "Zero variance",
        detail: "Cross-checked cash waterfall, tax depreciation, and exit assumptions for capital committee sign-off.",
      },
    ],
    methodology: [
      "Modeled annual operating revenue, direct development outlays, working capital turns, and exit valuation across bear, base, and upside cases.",
      "Constructed dynamic sensitivity tables around acquisition cost (+/-10% to 20%) and discount rate bands.",
      "Summarized payback period and break-even occupancy thresholds for investment committee review.",
    ],
    stack: ["excel"],
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((project) => project.slug === slug);
}
