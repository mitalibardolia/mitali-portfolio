export const PROFILE = {
  name: "Mitali Bardolia",
  roleTitle: "Senior Financial Planning & Analysis Analyst",
  email: "mitalibardolia26@gmail.com",
  location: "Chicago, IL",
  headline:
    "Senior Financial Planning & Analysis Analyst specializing in predictive forecasting, risk modeling, and quantitative capital allocation.",
  linkedin: "https://www.linkedin.com/in/mitali-bardolia/",
} as const;

export const RESUME_SUMMARY =
  "Results-driven financial professional with years of experience in conducting comprehensive financial analyses, investment evaluations, and market research. Skilled in financial modeling, risk assessment, and portfolio management, with a strong ability to distill complex data into actionable insights for strategic decision-making. Adept at using quantitative methods and analytical software to evaluate trends, forecast performance, and support investment initiatives.";

export interface ExperienceItem {
  id: string;
  role: string;
  resumeRole: string;
  company: string;
  location: string;
  period: string;
  resumePeriod: string;
  isCurrent?: boolean;
  highlight?: string;
  logoUrl?: string;
  logoImage?: string;
  summary: string;
  bullets: string[];
  skills: string[];
  relatedProjectSlugs?: string[];
  hasRecommendation?: boolean;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "geico-sr-fpa",
    logoUrl: "https://www.logo.dev/search/brands/geico.com",
    logoImage: "/assets/geico.png",
    role: "Senior FP&A analyst",
    resumeRole: "Senior Financial Planning & Analysis Analyst",
    company: "GEICO",
    location: "Chicago, IL",
    period: "Oct 2025 – Nov 2026",
    resumePeriod: "Oct 2025 - Nov 2026",
    isCurrent: true,
    highlight: "$25M unit",
    summary:
      "Direct FP&A for the $25M Emerging Business unit across 6+ client portfolios targeting 40% YoY growth. Architect multi-year forecasting models, dynamic FTE capacity frameworks, and unit-cost pricing in Snowflake SQL and Python for C-suite executive presentations.",
    bullets: [
      "Direct comprehensive Financial Planning & Analysis (FP&A) for the $25M Emerging Business unit, driving strategic planning, P&L management, and profitability analysis across 6+ client portfolios",
      "Architect full-cycle analytics frameworks and multi-year financial forecasting models to project client-level revenue and volume, improving enterprise-wide financial transparency and targeting 40% YoY growth",
      "Build dynamic workforce planning and capacity models translating projected operational volumes into FTE requirements, directly driving data-based staffing-related decisions and optimizing operational expenses",
      "Execute complex pricing strategy and profitability analysis, incorporating unit-cost modeling, break-even analysis, and business-case evaluations to evaluate cross-functional growth opportunities",
      "Steer the end-to-end analytics lifecycle by extracting multi-million row datasets using SQL and Snowflake, building automated financial models in Python and Excel, and designing Power BI dashboards for C-suite executive presentations",
      "Lead monthly financial and operational performance reporting cycles, producing the executive package and presenting key variance analyses, cost allocations, and business insights to senior leadership",
      "Serve as the FP&A technical lead and peer mentor, training junior analysts in advanced SQL coding, data integrity, and best-practice financial modeling",
    ],
    skills: ["Snowflake", "Python", "P&L management", "Power BI"],
    relatedProjectSlugs: ["tpa-monthly-review"],
    hasRecommendation: true,
  },
  {
    id: "geico-fpa",
    logoUrl: "https://www.logo.dev/search/brands/geico.com",
    logoImage: "/assets/geico.png",
    role: "FP&A analyst",
    resumeRole: "Financial Planning & Analysis Analyst",
    company: "GEICO",
    location: "Chicago, IL",
    period: "Sep 2024 – Sep 2025",
    resumePeriod: "Sep 2024 - Sep 2025",
    highlight: "Auto damage",
    summary:
      "Managed financial and operational data for Auto Damage portfolio (~35% regional volume). Automated inflation-adjusted vehicle trend models with CPI-linked Python scripts (40% efficiency boost) and mitigated exposure by up to 20% in ERM alignment.",
    bullets: [
      "Conducted rigorous financial and operational data analysis for GEICO Claims, managing an Auto Damage portfolio representing ~35% of regional claim volume to evaluate cost drivers, claim frequency, severity, and repair trends",
      "Automated inflation-adjusted vehicle trend analysis utilizing CPI-linked Python scripts and Excel Power Query, eliminating manual processing and increasing reporting efficiency by 40% while enhancing data accuracy",
      "Evaluated vehicle inventory risks, OEM vs. non-OEM parts impact, and EV (Tesla) trends, assessing supply chain disruptions and tariff impacts to accurately forecast cost escalation by 14%",
      "Assessed policy limit adjustments through advanced quantitative risk modeling, mitigating exposure and operational risks by up to 20% in strict alignment with enterprise risk management (ERM) standards",
      "Engineered and maintained highly optimized SQL queries and complex Excel financial models to streamline claims data extraction, improving ad-hoc reporting turnaround time for claims leadership by 45%",
      "Analyzed total loss trends against macroeconomic inflation and market volatility, translating complex vehicle mix datasets into actionable strategic insights for senior executives and improving forecasting accuracy by 10%",
    ],
    skills: ["Claims analytics", "CPI modeling", "ERM risk", "SQL"],
    relatedProjectSlugs: ["claims-predictive-engine"],
    hasRecommendation: true,
  },
  {
    id: "geico-intern",
    logoUrl: "https://www.logo.dev/search/brands/geico.com",
    logoImage: "/assets/geico.png",
    role: "Analyst intern",
    resumeRole: "Analyst Intern",
    company: "GEICO",
    location: "Chevy Chase, MD",
    period: "Jun 2024 – Aug 2024",
    resumePeriod: "June 2024 - Aug 2024",
    summary:
      "Optimized enterprise data infrastructure using SQL, boosting data extraction efficiency by 30% and improving reporting turnaround times. Presented analytical findings directly to senior leadership.",
    bullets: [
      "Optimized data infrastructure by leveraging SQL, improving efficiency and accuracy in data extraction and reporting by 30%",
      "Identified and implemented process improvements, increasing data extraction and analysis efficiency by 25%",
      "Led and presented analyst projects to senior management, developing leadership and communication skills",
      "Applied data management skills to organize and analyze financial information, improving data integrity by 15%",
    ],
    skills: ["SQL", "Data infrastructure", "Executive presentation"],
    hasRecommendation: true,
  },
  {
    id: "skywalker-intern",
    logoImage: "/assets/skywalker.png",
    role: "Analyst intern",
    resumeRole: "Analyst Intern",
    company: "Skywalker Property Partners",
    location: "Bedford, TX",
    period: "Jan 2024 – May 2024",
    resumePeriod: "Jan 2024 - May 2024",
    summary:
      "Developed M&A cash flow forecasts in Excel, abstracted commercial lease agreements, and audited 1,000+ invoices with zero margin variance to protect operational expenditure.",
    bullets: [
      "Developed a comprehensive merger & acquisition (M&A) model, analyzing cash flow forecasts in Excel with meticulous attention to detail",
      "Improved payment reconciliation accuracy by 15% while managing financial operations",
      "Assisted in preparing financial models that accurately predicted financial and operational results under various scenarios",
      "Administered lease abstraction, verified 1000+ invoices with zero errors, and improved processing efficiency by 20%",
    ],
    skills: ["M&A cash flows", "Lease abstraction", "Excel"],
  },
  {
    id: "uta-assistant",
    logoUrl: "/assets/uta.jpeg",
    logoImage: "/assets/uta.jpeg",
    role: "Post award student assistant",
    resumeRole: "Post Award Student Assistant",
    company: "University of Texas at Arlington",
    location: "Arlington, TX",
    period: "Aug 2023 – Jan 2024",
    resumePeriod: "Aug 2023 - Jan 2024",
    summary:
      "Managed research award closures in Excel and streamlined record management, cutting retrieval time by 50% across grant cycles.",
    bullets: [
      "Streamlined financial tasks, including creating new awards and grant closures in MS Excel, improving data accuracy by 25%",
      "Organized a system of physical files, showcasing commitment to maintaining a streamlined workflow, reducing retrieval time by 50%",
    ],
    skills: ["Grant accounting", "Compliance", "Excel"],
  },
  {
    id: "ranjit-analyst",
    role: "Finance analyst",
    resumeRole: "Finance Analyst",
    company: "Ranjit Galledar & Company",
    location: "Gujarat, India",
    period: "Sep 2021 – Nov 2022",
    resumePeriod: "Sep 2021 - Nov 2022",
    summary:
      "Conducted DCF, NPV, and IRR valuations across 100+ corporate clients. Designed automated financial models and reporting dashboards driving 30% operational cost savings.",
    bullets: [
      "Conducted Discounted Cash Flow (DCF), Net Present Value (NPV), Internal Rate of Return (IRR) analyses to assess investment opportunities and improve decision-making",
      "Performed financial statement analysis and both quantitative and qualitative assessments to support strategic decision-making",
      "Developed Excel templates and established efficient data processes, reducing closing time by 30% and discrepancies by 20%",
      "Analyzed income statements, cash flow statements, and balance sheets to evaluate financial health and identify improvement areas",
      "Prepared and presented financial reports, forecasts, and dashboards, driving 30% cost savings and a 20% increase in client retention",
      "Participated in due diligence meetings, collaborated with stakeholders, and conducted ad-hoc financial research and analytics",
      "Assisted in the preparation of monthly and quarterly presentations to assess operational performance",
      "Managed financial operations and accounting analyses for 100+ companies, enhancing data accuracy and integrity",
    ],
    skills: ["DCF / NPV / IRR", "Financial modeling", "Corporate valuation"],
  },
];

export interface EducationItem {
  id: string;
  shortDegree: string;
  degree: string;
  shortInstitution: string;
  institution: string;
  location: string;
  levelLabel: string;
  period: string;
  gpa?: string;
  logo: string;
  logoAlt: string;
  shortCoursework: string;
  fullCoursework: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: "uta-msqf",
    shortDegree: "MS in quantitative finance",
    degree: "Master of Science in Quantitative Finance",
    shortInstitution: "UT Arlington",
    institution: "University of Texas at Arlington",
    location: "Arlington, TX",
    levelLabel: "Master's",
    period: "Jan 2023 – Aug 2024",
    gpa: "GPA 3.92",
    logo: "/assets/uta.jpeg",
    logoAlt: "University of Texas at Arlington logo",
    shortCoursework:
      "Investment banking, portfolio construction, derivatives, risk management.",
    fullCoursework:
      "Coursework focused on Investment Banking, Portfolio Construction, Mathematical Finance, Financial Derivatives, Stocks, Bonds, Options, Modeling and Analytics, Risk Management.",
  },
  {
    id: "vnsgu-bcom",
    shortDegree: "B.Com in accounting and finance",
    degree: "Bachelor of Commerce in Accounting and Finance",
    shortInstitution: "VNSGU",
    institution: "Veer Narmad South Gujarat University",
    location: "Gujarat, IN",
    levelLabel: "Bachelor's",
    period: "Jun 2018 – Jul 2021",
    logo: "/assets/vnsgu.png",
    logoAlt: "Veer Narmad South Gujarat University logo",
    shortCoursework:
      "Advanced statistics, accounting, economics, investment principles.",
    fullCoursework:
      "Coursework focused on Advanced Statistics, Advanced Accounting and Finance, Economics, Investment Principles.",
  },
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  badge?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "sie",
    title: "SIE (Securities Industry Essentials)",
    issuer: "FINRA",
    date: "Jan 2026",
    badge: "Active",
    image: "/assets/certificates/finra-sie.svg",
  },
  {
    id: "financial-modeling",
    title: "Financial Modeling and Forecasting Financial Statements",
    issuer: "LinkedIn Learning",
    date: "Apr 2024",
    image: "/assets/certificates/linkedin-financial-modeling.svg",
  },
  {
    id: "capital-markets",
    title: "Understanding of Capital Markets",
    issuer: "LinkedIn Learning",
    date: "Aug 2023",
    image: "/assets/certificates/linkedin-capital-markets.svg",
  },
  {
    id: "bmc",
    title: "Bloomberg Market Concept (BMC)",
    issuer: "Bloomberg",
    date: "Apr 2023",
    image: "/assets/certificates/bloomberg-bmc.svg",
  },
  {
    id: "ca-icai",
    title: "Chartered Accountant Intermediate and Foundation",
    issuer: "The Institute of Chartered Accountants of India (ICAI)",
    date: "Nov 2018",
    image: "/assets/certificates/icai-ca.svg",
  },
];

export interface ResumeSkillCategory {
  id: string;
  label: string;
  items: string[];
}

export const RESUME_SKILL_CATEGORIES: ResumeSkillCategory[] = [
  {
    id: "financial-modeling",
    label: "Financial modeling",
    items: [
      "Black-Scholes",
      "Binomial",
      "Real Options",
      "Monte Carlo Simulations",
      "Sensitivity & Scenario Analysis",
      "Regression Analysis",
    ],
  },
  {
    id: "investment-analysis",
    label: "Investment analysis",
    items: [
      "Discounted Cash Flow (DCF)",
      "Comparable Companies",
      "Precedent Transactions",
      "Leveraged Buyout (LBO) Models",
    ],
  },
  {
    id: "data-visualization",
    label: "Data analysis and visualization",
    items: [
      "Python",
      "Snowflake",
      "R",
      "SQL",
      "STATA",
      "Tableau",
      "Power BI",
      "Microsoft Excel",
      "Word",
      "PowerPoint",
      "VBA",
      "Macro",
      "Google Suite",
      "Bloomberg Terminal",
    ],
  },
  {
    id: "soft-skills",
    label: "Soft skills",
    items: [
      "Problem-Solving",
      "Attention to Detail",
      "Strategic and Creative Thinking",
      "Written and Oral Communication & Presentation",
      "Project and Time Management",
      "Ability to Work in a Team and Independently",
    ],
  },
];

export const RECOMMENDATION_LETTER = {
  company: "GEICO",
  date: "12/03/2026",
  salutation: "To Whom It May Concern,",
  highlightQuote:
    "During Mitali's 2.5 years at GEICO, she has demonstrated exceptional learning agility, quickly emerging as one of the strongest analysts within the finance department. I would hire Mitali again in a heartbeat.",
  paragraphs: [
    "During Mitali's 2.5 years at GEICO, she has demonstrated exceptional learning agility, quickly emerging as one of the strongest analysts within the finance department. Her technical skills, combined with her ability to critically evaluate outputs and dissect complex trends, have helped our team turn data into actionable insights.",
    "One of Mitali's defining strengths is her commitment to data rigor and her ability to work effectively with large, complex datasets. She consistently validates her work through internal checks while leveraging her business acumen to assess whether the results make sense. That mindset has strengthened the credibility of our team's work and made her a go-to resource both within our team and across the organization.",
    "One example that highlights these strengths was her recent work on a model evaluation, where she independently navigated a complex and initially ambiguous ask to identify segments where the model was over/under projecting. She surfaced key drivers, prioritized the most significant opportunities, and provided leadership with clear insights to inform model improvements.",
    "Beyond her analytical capabilities, Mitali has developed into a strong consultant and trusted business partner. She helps key stakeholders understand their results, challenges conventional thinking, and clearly articulates the economic implications of emerging trends and broader business initiatives. She operates with a high degree of autonomy and has a unique ability to take ambiguous questions, create structure around them, and develop meaningful storylines that often go well beyond the initial ask.",
    "Mitali was a top talent at GEICO and has tremendous potential. Her intellectual curiosity, analytical ability, and broad skill set would make her a valuable addition to any organization. I would hire Mitali again in a heartbeat. I have complete confidence in her ability to take on challenging assignments, quickly learn the business and its mission, and bring a thoughtful and unique perspective to whatever problem she is asked to solve.",
  ],
  closing: "Regards,",
  author: {
    name: "Markus Fiordaliso",
    title: "Director | FP&A",
    company: "GEICO",
    email: "markusfiordaliso@geico.com",
  },
  pdfUrl: "/assets/documents/geico-recommendation-letter.pdf",
  pdfFilename: "GEICO-Recommendation-Letter-Mitali-Bardolia.pdf",
  relatedProjectSlugs: ["tpa-monthly-review", "claims-predictive-engine"],
} as const;

export const RESUME_DOCUMENT = {
  title: "Mitali Bardolia Resume",
  subtitle: "2-page CV covering GEICO FP&A, MS in Quantitative Finance (3.92 GPA), projects, and FINRA SIE.",
  updatedLabel: "Updated Nov 2026",
  pdfUrl: "/assets/documents/mitali-bardolia-resume.pdf",
  pdfFilename: "Mitali-Bardolia-Resume.pdf",
} as const;
