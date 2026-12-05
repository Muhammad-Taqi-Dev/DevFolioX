// Project data shared by the homepage cards and the /work/[slug] case-study
// pages. Text follows the copy guidelines in CLAUDE.md.

/** One screenshot in a project's screen catalogue. Files live in public/work/<slug>/. */
export interface Screen {
  src: string;
  /** Intrinsic pixel size, so the layout doesn't shift while images load. */
  width: number;
  height: number;
  /** Short name of the screen, e.g. "Printable invoice". */
  title: string;
  /** One or two sentences: what the screen shows and the decision behind it. */
  caption: string;
  alt: string;
  device?: "desktop" | "mobile";
  /**
   * "cover" (default) fills the 16:10 frame from the top, for app screens.
   * "contain" shows the whole image, for charts, diagrams and console output.
   * Phone screens are always contained.
   */
  fit?: "cover" | "contain";
}

/** A supporting document (user guide, product brief…) offered as a download. */
export interface ProjectDoc {
  label: string;
  href: string;
  /** e.g. "PDF · 900 KB" */
  meta: string;
  description?: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  /** Employer, for projects built at work. Shown instead of a generic tag. */
  company?: string;
  /** Card label when there's no employer. Defaults to "Personal project". */
  tag?: string;
  role?: string;
  period?: string;
  description: string;
  /** Exactly three "Label: body" entries: Problem, What I did, Result. */
  features: string[];
  technologies: string[];
  github?: string;
  /** Label for the code link when it isn't the current code, e.g. "Code (earlier version)". */
  codeLabel?: string;
  live?: string;
  featured?: boolean;
  isCompanyProject?: boolean;
  /** Screen catalogue. The first screen is the cover on the homepage card. */
  screens?: Screen[];
  docs?: ProjectDoc[];
  /** Shown under the links on the case study, e.g. demo login or why there's no link. */
  accessNote?: string;
}

/** Label shown above the title on cards and in the case-study facts. */
export const projectContext = (p: Project) => p.company ?? p.tag ?? "Personal project";

const CASE_LABELS = new Set(["Problem", "What I did", "Result"]);

export const parseFeature = (feature: string) => {
  const idx = feature.indexOf(": ");
  if (idx === -1) return { label: null, body: feature };
  const label = feature.slice(0, idx).trim();
  return CASE_LABELS.has(label)
    ? { label, body: feature.slice(idx + 2).trim() }
    : { label: null, body: feature };
};

export const projects: Project[] = [
  {
    title: "Ambaar",
    slug: "ambaar",
    tag: "Own product",
    subtitle: "Inventory, invoicing and credit for wholesalers in Pakistan",
    role: "Solo: product, design and engineering",
    period: "Nov 2026 – Present",
    description:
      "A multi-tenant SaaS for distributors who buy and sell by the carton and the piece, sell on credit, and run their business from Android phones. I designed and built all of it. It's live with a demo business I use to pitch to clients, with published plans from a free Starter tier up.",
    features: [
      "Problem: Small wholesalers in Pakistan track stock and customer credit (udhaar) on paper or in spreadsheets. My earlier Flask prototype for the same problem had a stock counter that drifted on every edit, money stored as floats, and SQL built from f-strings.",
      "What I did: Rebuilt it in TypeScript end to end: React + Vite on the front, a Hono API on Cloudflare Workers, and Postgres on Neon through Drizzle. Stock is an append-only ledger, so stock on hand is a sum and voiding an invoice writes reversing entries instead of editing history. Money is stored in integer paisa, quantities in integer pieces shown as cartons + pieces, and every query is scoped to the tenant. Invoices go draft → posted → cancelled, warn before stock goes negative or a customer passes their credit limit, and print or share on WhatsApp. Payments link to bills, wrong ones are cancelled with a reason rather than deleted, and each customer and supplier has a statement with a running balance computed in SQL. Every list is paged and filtered on the server with its state in the URL. On phones it installs as a PWA with a floating bottom tab bar and searchable pickers. The whole UI works in English, right-to-left Urdu and Roman Urdu.",
      "Result: It runs on Cloudflare's and Neon's free plans, so it costs nothing until clients pay. Changes go through a dev → staging → main → production flow: every pull request runs typecheck, tests, a migration drift check, a migration safety check and a bundle-size check, and staging must pass end-to-end suites (tenant isolation, invoices, payments, lists, rate limits; 130+ checks) before a release reaches production. Sign-in and API writes are rate limited, plan limits are enforced in the API, and every migration ships with a tested rollback.",
    ],
    technologies: [
      "TypeScript",
      "React 19",
      "Hono",
      "Cloudflare Workers",
      "PostgreSQL",
      "Neon",
      "Drizzle ORM",
      "Better Auth",
      "TanStack Query",
      "Tailwind CSS",
      "Zod",
      "GitHub Actions",
      "OpenAPI",
      "PWA",
      "i18n (English / Urdu / Roman Urdu)",
    ],
    live: "https://ambaar.ambaar-api.workers.dev",
    accessNote:
      "Demo login: demo@ambaar.test / Ambaar@2026 (business: Demo Traders). It's a shared demo, so please don't enter anything real. The code is private.",
    screens: [
      {
        src: "/work/ambaar/invoice.png",
        width: 1600,
        height: 1025,
        title: "Printable invoice",
        caption:
          "What a client judges first. Quantities read as cartons + pieces, the cost at the time of sale is snapshotted for profit reports, and the same page prints to PDF or shares on WhatsApp.",
        alt: "Ambaar sales invoice SI-000029 for Pak Mart with three line items in cartons and pieces, subtotal, amount received and balance due.",
      },
      {
        src: "/work/ambaar/new-sale.png",
        width: 1600,
        height: 1025,
        title: "New sale",
        caption:
          "Each line is entered as cartons + loose pieces. Stock on hand and the customer's balance show as you type, so a shortfall is visible before anything is saved.",
        alt: "New sale form with customer Rehman Superstore, two product lines with carton and piece inputs, and red notes saying stock is not enough.",
      },
      {
        src: "/work/ambaar/post-warning.png",
        width: 1600,
        height: 1025,
        title: "Guardrails, not blockers",
        caption:
          "Posting warns when stock would go negative or a customer passes their credit limit, then lets the owner decide. Wholesalers often sell stock that's arriving today, so a hard block would just push them back to paper.",
        alt: "Dialog titled 'Post this invoice anyway?' listing two low-stock warnings and a credit-limit warning, with Cancel and Post anyway buttons.",
      },
      {
        src: "/work/ambaar/products.png",
        width: 1600,
        height: 1025,
        title: "Products",
        caption:
          "Searchable, paged tables with filters (supplier, low stock, out of stock) instead of cards, because owners scan long lists. Stock here is a sum over the movement ledger, never a stored counter.",
        alt: "Products table with search, a supplier filter and stock chips, listing items with brand, SKU, supplier, stock in cartons and pieces, and price per carton.",
      },
      {
        src: "/work/ambaar/products-urdu.png",
        width: 1600,
        height: 1025,
        title: "Urdu, right to left",
        caption:
          "Every string ships in English, Urdu and Roman Urdu, and the build fails if a translation is missing. The Urdu is everyday shop Urdu from a glossary, not textbook Urdu, and logical CSS properties mirror the whole layout.",
        alt: "The same products screen in Urdu with a right-to-left layout and the sidebar on the right.",
      },
      {
        src: "/work/ambaar/statement.png",
        width: 1600,
        height: 1025,
        title: "Customer statement",
        caption:
          "Udhaar, settled. Every posted bill and payment with a running balance computed in SQL, shared on WhatsApp or printed for the customer. A wrong payment is cancelled with a reason, never deleted.",
        alt: "Statement for a demo customer listing bills and a JazzCash payment with sale, received and running balance columns, and Record payment, Print and WhatsApp buttons.",
      },
      {
        src: "/work/ambaar/dashboard.png",
        width: 1600,
        height: 1025,
        title: "Dashboard",
        caption:
          "Products, low stock, stock value at cost and money owed by customers, all computed in SQL from real data. No placeholder charts.",
        alt: "Dashboard with four stat cards (products, low stock, stock value, receivables) and a 'Reorder soon' table.",
      },
      {
        src: "/work/ambaar/mobile-dashboard.png",
        width: 780,
        height: 1688,
        title: "On a phone",
        caption:
          "Most owners run the business from an Android phone, so it installs as a PWA with a floating bottom tab bar (Home, Sales, Products, Customers, More). Shown here in Urdu, mirrored right to left.",
        alt: "Ambaar dashboard in Urdu on a phone screen with stacked stat cards and a floating bottom tab bar.",
        device: "mobile",
      },
    ],
    docs: [
      {
        label: "User guide",
        href: "/work/ambaar/Ambaar-User-Guide.pdf",
        meta: "PDF · 1.1 MB",
        description:
          "The guide that ships with the app (also under Help), with step-by-step screens.",
      },
    ],
    featured: true,
  },
  {
    title: "Landed",
    slug: "landed",
    tag: "Personal tool",
    subtitle: "A job search tracker built around one question: what should I do today?",
    role: "Solo: design and engineering",
    period: "Jun 2026 – Present",
    description:
      "A single-user tracker for target companies, applications, interviews and offers. I built it for my own job search, so it isn't public. The screens below use made-up companies.",
    features: [
      "Problem: My job search lived in a spreadsheet with more than 20 columns. It held everything but never told me what to do next: which follow-ups were overdue, which interviews were this week, or which strong targets I still hadn't applied to.",
      "What I did: Built a Next.js 16 + React 19 app on Supabase Postgres with Drizzle. The Today page turns the data into a to-do list: follow-ups that are due, interviews and offer deadlines in the next 7 days, and an apply-next queue sorted by priority. There's a drag-and-drop pipeline board, a side panel for interview rounds and offers, and a weekly plan. A database trigger logs every status change. Saves are optimistic and roll back with a message if they fail, and a small read cache compares a row count + last-updated version before refetching, so pages don't wait on a distant database.",
      "Result: It replaced the spreadsheet for my own search. It imports the old sheet, exports back to Excel, installs on my phone as a PWA with a bottom tab bar, and keeps a full status history I can turn into funnel and time-in-stage numbers later.",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Drizzle ORM",
      "PWA",
      "Service Worker",
      "SheetJS",
    ],
    accessNote:
      "A personal tool with no login yet, so there's no public link and the code is private. The screens use demo data, not my real applications.",
    screens: [
      {
        src: "/work/landed/today.png",
        width: 1600,
        height: 1025,
        title: "Today",
        caption:
          "The home page answers one question: what should I do today? Overdue follow-ups come first, then interviews and offer deadlines for the next 7 days. Marking one done snoozes it a week.",
        alt: "Landed Today page greeting the user, with four stat cards, a 'Needs attention' list of follow-ups, interviews and an offer deadline, and a pipeline summary.",
      },
      {
        src: "/work/landed/pipeline.png",
        width: 1600,
        height: 1025,
        title: "Pipeline board (dark theme)",
        caption:
          "Drag a card between stages and the right dates fill in. Each card shows how far the application has got and the next thing due. The theme follows the OS, or can be set by hand.",
        alt: "Kanban board in dark theme with Applied, Screening, Interview and Offer columns, each card showing stage progress and the next follow-up or interview.",
      },
      {
        src: "/work/landed/side-panel.png",
        width: 1600,
        height: 1025,
        title: "Side panel",
        caption:
          "Everything about one company without leaving the page: one-click status, dates, contacts and each interview round. Esc closes it and Ctrl + Enter saves.",
        alt: "Side panel for Northwind Payments with status chips, application and follow-up dates, and two interview rounds.",
      },
      {
        src: "/work/landed/companies.png",
        width: 1600,
        height: 1025,
        title: "Companies",
        caption:
          "Every target in one table, with category tabs, filters and / to search. Apply opens the careers page and sets the applied and follow-up dates in one click.",
        alt: "Companies table with category tabs, search and filters, listing companies with location, priority, status, next date and an Apply button.",
      },
      {
        src: "/work/landed/mobile-today.png",
        width: 780,
        height: 1688,
        title: "Installed on a phone",
        caption:
          "It installs as a PWA and switches to a bottom tab bar on small screens. Job data always loads live; only the app shell is cached.",
        alt: "Landed Today page on a phone with stat cards, the needs-attention list and a bottom tab bar.",
        device: "mobile",
      },
    ],
    featured: true,
  },
  {
    title: "VersEye",
    slug: "verseye",
    company: "QBS Co.",
    subtitle: "Workforce monitoring platform for enterprise teams",
    role: "Full-stack engineer at QBS Co. (.NET + Next.js)",
    period: "Feb 2026 – Oct 2026",
    description:
      "Managers use VersEye to watch live activity, KPIs and logs across their organisation. I worked on the .NET backend and the Next.js dashboards: caching, auth, permissions and the live monitoring screens.",
    features: [
      "Problem: The live monitoring screens called the same external services on every refresh and took 1.6s to load. Admins also assigned permissions one at a time, by hand.",
      "What I did: Cached third-party responses and metadata in Redis and merged the duplicate API calls behind each screen, across 10+ services. Added JWT auth with refresh-token rotation and built an RBAC screen for assigning 278 permissions in bulk.",
      "Result: Screens load in under 600ms, onboarding a new team takes about 40% less time, and 21 KPIs update live at org, employee and product level.",
    ],
    technologies: [
      ".NET Core",
      "C#",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Docker",
      "JWT",
      "RBAC",
      "SSR",
      "Monorepo",
      "Micro-frontends",
    ],
    // live: internal platform URL removed for privacy/company policy
    featured: true,
    isCompanyProject: true,
  },
  {
    title: "Ajeek-KSA",
    slug: "ajeek-ksa",
    company: "QBS Co.",
    subtitle: "Multi-tenant service marketplace in Saudi Arabia",
    role: ".NET intern at QBS Co.",
    period: "Dec 2024 – Mar 2025",
    description:
      "A platform where service companies take orders, run jobs and meet their SLAs, each with its own business rules. I built two of its .NET microservices.",
    features: [
      "Problem: Service workflows were run by hand and SLA tracking was spread across tools, so late jobs were spotted late and compliance was hard to prove.",
      "What I did: Built the Product service and an SLA orchestration service in .NET with Clean Architecture. SLA checks run in the background and flag breaches automatically. Added structured logging with Serilog and Application Insights.",
      "Result: Less manual follow-up for the operations team, and one place to see SLA status across every tenant.",
    ],
    technologies: [
      ".NET 6",
      "Microservices",
      "Clean Architecture",
      "Entity Framework",
      "PostgreSQL",
      "JWT",
      "Docker",
      "REST API",
      "Serilog",
      "Application Insights",
      "Azure Blob Storage",
      "FluentValidation",
      "Swagger",
    ],
    // live link removed for privacy/company policy
    featured: true,
    isCompanyProject: true,
  },
  {
    title: "TenXed",
    slug: "tenxed",
    company: "KoderLabs",
    subtitle: "Learning platform for parents, children and instructors",
    role: ".NET developer at KoderLabs",
    period: "Apr 2025 – Oct 2025",
    description:
      "A .NET 8 platform where parents enrol their children, instructors run classes, and payments and notifications happen in the background. I worked on auth, notifications and payments.",
    features: [
      "Problem: Three kinds of users needed different sign-up flows and permissions, plus notifications and payments that wouldn't slow down the main API.",
      "What I did: Set up JWT and role-based access with OTP sign-up. Moved email and push notifications to queue-triggered Azure Functions. Integrated Stripe payments and Azure Blob Storage, and added Serilog and Application Insights for tracing.",
      "Result: Background work runs off the request path, each role sees only what it should, and production issues can be traced from the logs.",
    ],
    technologies: [
      ".NET 8",
      "ASP.NET Core Web API",
      "Azure Functions",
      "Entity Framework Core",
      "PostgreSQL",
      "JWT",
      "Stripe",
      "Azure Blob Storage",
      "SignalR",
      "Redis",
      "Serilog",
      "Application Insights",
      "FluentValidation",
      "MailKit / SendGrid",
      "NSwag / OpenAPI",
      "Clean Architecture",
    ],
    accessNote:
      "Built at KoderLabs for a client, so the code is private. The screens are the real web app running against a mock API: every parent, child, instructor and class in them is made up.",
    screens: [
      {
        src: "/work/tenxed/parent-home.png",
        width: 1600,
        height: 1025,
        title: "Parent feed",
        caption:
          "Parents follow the classes instructors post, filtered by grade and interest. Parent, child and instructor each get their own view, decided by the JWT roles and permissions I set up in the API.",
        alt: "TenXed parent home: a grid of class posts with cover, subject, grade, age range, instructor, likes and repost counts.",
      },
      {
        src: "/work/tenxed/post-detail.png",
        width: 1600,
        height: 1025,
        title: "A class",
        caption:
          "Where and when it runs, who teaches it, and Add to Board, which pins it to one of the parent's children.",
        alt: "Class detail for 'Fractions with Pizza' with address, days, time, instructor, likes, reposts and an Add to Board button.",
      },
      {
        src: "/work/tenxed/parent-children.png",
        width: 1600,
        height: 1025,
        title: "Child profiles",
        caption:
          "A parent creates a profile for each child, who then signs in with a PIN. The OTP sign-up and PIN verification behind this were part of my auth work.",
        alt: "Your Children Profiles page with two child cards showing age, grade, language and interests.",
      },
      {
        src: "/work/tenxed/instructor-home.png",
        width: 1600,
        height: 1025,
        title: "Instructor posts",
        caption:
          "Instructors manage their classes here. Notifications about new posts go out from queue-triggered Azure Functions, so the API never waits on email or push delivery.",
        alt: "Instructor 'My Posts' page with the instructor's class cards and a Create Post button.",
      },
      {
        src: "/work/tenxed/create-post.png",
        width: 1600,
        height: 1025,
        title: "Creating a class",
        caption: "Title, subject, grade, age range, days, times and media for a new class.",
        alt: "Create Post form with title, subject, grade and age range fields.",
      },
      {
        src: "/work/tenxed/child-home.png",
        width: 1600,
        height: 1025,
        title: "The child's view",
        caption: "Children sign in to a simpler app of their own: the classes and the ones they liked, with no settings or payments.",
        alt: "Child home with All Posts and Liked Posts tabs and a grid of class cards.",
      },
    ],
    featured: true,
    isCompanyProject: true,
  },
  {
    title: "TrackWise",
    slug: "trackwise",
    subtitle: "Personal finance app with ML categorisation and forecasting",
    role: "Backend & ML lead, final-year project (team of 3)",
    period: "May 2025 – Jun 2026",
    description:
      "TrackWise sorts your transactions into categories, forecasts next month's spending, and flags anything unusual. It's live on Azure and Vercel, with 10 beta users on real data.",
    features: [
      "Problem: Most expense apps make you categorise everything by hand, and they tell you nothing about what's coming next or what looks wrong.",
      "What I did: Designed a 56-endpoint NestJS + PostgreSQL backend (modular monolith) on Azure, with JWT auth, email OTPs in Redis and an audit log. Built a separate FastAPI inference service on a Hugging Face Space with three kinds of model: SBERT + calibrated logistic regression for categories (auto-assigned only above 85% confidence), Prophet for next-month forecasts, and a hybrid rules + model anomaly detector. The backend calls it with a 5-second timeout, two retries and an hour of Redis caching, so a slow or sleeping ML service never blocks the finance core. Added Jest tests, GitHub Actions CI and email 2FA.",
      "Result: 88% accuracy on transaction categories, 0.87 AUC-ROC on anomaly detection, and spending forecasts once a user has 3+ months of history.",
    ],
    technologies: [
      "NestJS",
      "Angular 19",
      "PostgreSQL",
      "FastAPI",
      "Redis",
      "SBERT",
      "scikit-learn",
      "Prophet",
      "Jest",
      "GitHub Actions",
      "Azure",
      "Vercel",
      "Hugging Face",
      "2FA",
      "REST API",
    ],
    screens: [
      {
        src: "/work/trackwise/dashboard-1.png",
        width: 1662,
        height: 797,
        title: "Dashboard",
        caption:
          "Income, expenses and savings for the month, the balance between them, and savings over time. Everything on it comes from the user's own transactions.",
        alt: "TrackWise dashboard in a dark theme with total income, expense and savings cards, a monthly balance chart and a savings line chart.",
        fit: "contain",
      },
      {
        src: "/work/trackwise/expense-1.png",
        width: 1663,
        height: 831,
        title: "Expenses and the forecast",
        caption:
          "Next month's predicted spend sits next to this month's total. After the 15th, the current month is projected forward first, so the forecast is for next month rather than this one.",
        alt: "Expenses page with this month's total, average weekly spend, a next-month prediction card and a twelve-month expense chart.",
        fit: "contain",
      },
      {
        src: "/work/trackwise/expense-2.png",
        width: 1665,
        height: 828,
        title: "Where the money went",
        caption:
          "Spending by category for the month, and an AI insight that compares each category with the user's normal level.",
        alt: "Monthly expense breakdown pie chart beside a Monthly Spending Insight list, with the recent expenses list below.",
        fit: "contain",
      },
      {
        src: "/work/trackwise/ai-overspend.png",
        width: 731,
        height: 449,
        title: "Overspending alert",
        caption:
          "The anomaly model marks a category as higher than normal for this user, not against a fixed budget.",
        alt: "Monthly Spending Insight card flagging Food & Dining as higher than normal and Utility as normal.",
        fit: "contain",
      },
      {
        src: "/work/trackwise/income-1.png",
        width: 1659,
        height: 826,
        title: "Income",
        caption:
          "Income gets the same treatment: sources are suggested from the description, and totals are tracked month by month.",
        alt: "Income page with total income, average weekly earning, active sources and a twelve-month income chart.",
        fit: "contain",
      },
      {
        src: "/work/trackwise/goals-2.png",
        width: 1664,
        height: 706,
        title: "Goals",
        caption:
          "Savings goals with progress, target, deadline and amount saved. Moving money into a goal is one database transaction, so the wallet and the goal can't disagree.",
        alt: "Goals grid with four savings goals, each showing a completion ring, target, saved amount and deadline.",
        fit: "contain",
      },
      {
        src: "/work/trackwise/goal-view-more.png",
        width: 400,
        height: 629,
        title: "One goal, in detail",
        caption:
          "Each allocation is logged, so a goal shows its full history and an allocation can be reversed.",
        alt: "Goal detail card for a trip: 63% complete, target and saved amounts, deadline, and an allocation history entry.",
        fit: "contain",
      },
      {
        src: "/work/trackwise/manage-category.png",
        width: 1673,
        height: 875,
        title: "Managing categories",
        caption: "Built-in categories plus the user's own, for both expenses and income.",
        alt: "Manage Taxonomy page listing built-in expense categories and the user's own categories.",
        fit: "contain",
      },
      {
        src: "/work/trackwise/home.png",
        width: 1600,
        height: 1025,
        title: "Landing page",
        caption: "The public home page on Vercel.",
        alt: "TrackWise landing page with the headline 'Smarter Spending Starts Here' and preview cards for balance, goals, a next-month prediction and an overspending alert.",
      },
    ],
    github: "https://github.com/Muhammad-Taqi-Dev/TrackWise",
    codeLabel: "Code (earlier version)",
    live: "https://track-wise2.vercel.app/home",
    featured: true,
  },
  {
    title: "CourseFlow",
    slug: "courseflow",
    subtitle: "University timetable generator",
    period: "Dec 2024 – Jan 2025",
    description:
      "Students pick their courses, CourseFlow finds the clashes, and two schedulers (Greedy and Backtracking) try to move the clashing classes to a free slot or room. Flask + SQLite.",
    features: [
      "Problem: Building a timetable by hand keeps producing clashes, like two courses a student needs landing in the same slot, or a teacher or room booked twice.",
      "What I did: Built the course catalogue and student selection in Flask + SQLite, conflict detection per day, and two resolvers: a Greedy one that takes the first free room or shifted slot, and a Backtracking one that searches combinations when the greedy choice fails. Both run on the same selection so the results can be compared side by side, with timings.",
      "Result: For each selection you get the clashes found, how each algorithm resolved them, and a list of anything neither could place, which still needs a person to decide.",
    ],
    technologies: ["Flask", "Python", "Algorithms", "SQLite", "Jinja"],
    screens: [
      {
        src: "/work/courseflow/conflict.png",
        width: 1600,
        height: 1025,
        title: "Clash found",
        caption:
          "A student's Friday has two courses that overlap in the same room. The schedule is grouped by day and the clash is called out with the exact time range.",
        alt: "Friday schedule table with a red box: 'Conflicts Detected for Friday', naming the two overlapping courses, and a Resolve Conflicts button.",
      },
      {
        src: "/work/courseflow/resolve.png",
        width: 1600,
        height: 1025,
        title: "Greedy vs Backtracking",
        caption:
          "Both algorithms run on the same selection. Greedy takes the first slot or room that works; Backtracking tries combinations when that fails. The page shows where each one put every course.",
        alt: "Resolve Course Conflicts page with the Greedy and Backtracking results side by side, each listing the resolved courses with time, room and day.",
      },
      {
        src: "/work/courseflow/all-courses.png",
        width: 1600,
        height: 1025,
        title: "Course catalogue",
        caption: "Admins add, edit and filter courses by teacher, code or day.",
        alt: "Course Schedule admin table listing teacher, course code, title, day, start and end time, room, and Edit/Delete actions.",
      },
      {
        src: "/work/courseflow/select.png",
        width: 1600,
        height: 1025,
        title: "Choosing courses",
        caption: "Students pick up to six courses, each shown with its day and time.",
        alt: "Select Your Courses list with checkboxes; several courses are ticked, each showing teacher, code, title, day and time.",
      },
    ],
    github: "https://github.com/Muhammad-Taqi-Dev/CourseFlow",
    featured: true,
  },
  {
    title: "Stock Management System",
    slug: "stock-management-system",
    subtitle: "My first inventory app, and the prototype that led to Ambaar",
    period: "Jan 2024 – Jul 2024",
    description:
      "A Flask + SQLite app for a wholesaler to track companies, clients, products, purchases and sales, with low-stock alerts. Building it taught me what an inventory system has to get right, and I later rebuilt it properly as Ambaar.",
    features: [
      "Problem: The wholesaler tracked stock, purchases and sales on paper, so they only found out an item had run out when a customer asked for it.",
      "What I did: Built a Flask app on SQLite with a page for each record type, stock kept in cartons per product, and an alert level per product that turns its card red and counts it on the dashboard.",
      "Result: It worked as a demo, and it showed me what I'd do differently. Stock was a counter that edits could push out of sync (it went negative in testing), passwords were stored in plain text, each sale could hold only one product, and the dashboard's top-products chart was hard-coded. Ambaar fixes each of these: a stock ledger, hashed passwords, invoices with line items, and charts from real data only.",
    ],
    technologies: ["Flask", "Python", "SQLite", "Jinja", "ApexCharts", "JavaScript"],
    screens: [
      {
        src: "/work/stock-management-system/products.png",
        width: 1600,
        height: 1025,
        title: "Products and low-stock alerts",
        caption:
          "Each product carries pieces per carton, cost and selling price, and an alert level. Biryani Masala is below its level, so its card turns red.",
        alt: "Products page with product cards; one card is red because its stock is below the alert level.",
      },
      {
        src: "/work/stock-management-system/dashboard.png",
        width: 1600,
        height: 1025,
        title: "Dashboard",
        caption:
          "The four counters are real. The Top 5 Products chart is not: it was hard-coded, one of the mistakes I made sure not to repeat in Ambaar.",
        alt: "Dashboard with counters for products, purchase orders, sales orders and inventory alerts, a bar chart and a line chart.",
      },
      {
        src: "/work/stock-management-system/sales.png",
        width: 1600,
        height: 1025,
        title: "Sales",
        caption: "One product per sale, which is why Ambaar's invoices have line items.",
        alt: "Sales page with cards showing product, client, cartons sold, price per carton, total and date.",
      },
      {
        src: "/work/stock-management-system/companies.png",
        width: 1600,
        height: 1025,
        title: "Companies",
        caption:
          "Suppliers with a representative, contact number and address. The data shown is made up.",
        alt: "Companies page with three supplier cards showing representative, contact and address.",
      },
    ],
    github: "https://github.com/Muhammad-Taqi-Dev/Stock-Management-System-Website",
    featured: true,
  },
  {
    title: "Chatbot Interface",
    slug: "chatbot-interface",
    subtitle: "Customer-service bot for English and Roman Urdu",
    period: "Sep 2024 – Oct 2024",
    description:
      "A customer-service chatbot that understands both English and Roman Urdu. Used by 500+ people, with about 85% satisfaction.",
    features: [
      "Problem: Support bots usually handle English only, which leaves out people who type in Roman Urdu.",
      "What I did: Wrote NLTK pattern matching for both languages and a mobile-friendly Flask chat UI.",
      "Result: 500+ users, about 85% satisfaction, and faster first replies.",
    ],
    technologies: ["Flask", "Python", "NLTK", "JavaScript", "HTML/CSS"],
    screens: [
      {
        src: "/work/chatbot-interface/conversation.png",
        width: 1600,
        height: 1200,
        title: "Mixed-language conversation",
        caption:
          'The same session switches between English and Roman Urdu ("kese ho?", "kya haal hai"), and the bot understands both, replying in Roman Urdu or English.',
        alt: "Chat window where the user writes in English and Roman Urdu and the bot replies in kind.",
        fit: "contain",
      },
    ],
    github: "https://github.com/Muhammad-Taqi-Dev/CHATBOT",
    featured: false,
  },
  {
    title: "Mini Compiler",
    slug: "mini-compiler",
    subtitle: "Compiler for a small C-like language, in Python",
    period: "Mar 2026 – May 2026",
    description:
      "Written from scratch for my compiler design course: lexer, parser, semantic checks and stack-based intermediate code for a small C-like language with if/else and while loops.",
    features: [
      "Problem: I wanted to understand how a compiler works end to end, not just read about it.",
      "What I did: Built four stages: a lexer, a recursive-descent parser, a semantic checker with a symbol table, and an emitter for stack-style IR. Arithmetic compiles to PUSH / LOAD / ADD / STORE, and if/else and while loops compile to labels with conditional and unconditional jumps (JZ, JMP).",
      "Result: Turns source code into tokens, a symbol table and runnable-looking IR, and stops with a clear message when a variable is used before it's declared.",
    ],
    technologies: [
      "Python 3",
      "Lexical Analysis",
      "Recursive Descent Parsing",
      "Semantic Analysis",
      "Intermediate Code Generation",
      "Symbol Table",
      "Compiler Design",
    ],
    screens: [
      {
        src: "/work/mini-compiler/pipeline.png",
        width: 1600,
        height: 1025,
        title: "Source to IR",
        caption:
          "Real output for the repo's sample program, laid out stage by stage. The if/else becomes JZ L0 … JMP L1, and the while loop becomes a LABEL L2 … JMP L2 cycle.",
        alt: "Four panels: source code, the token stream, the symbol table, and the generated stack-based intermediate code with labels and jumps.",
      },
      {
        src: "/work/mini-compiler/semantic-error.png",
        width: 1600,
        height: 650,
        title: "Semantic error",
        caption:
          "Using a variable that was never declared stops compilation with a specific message.",
        alt: "Source that assigns to an undeclared variable 'count', and the compiler output: Semantic Error: 'count' not declared.",
        fit: "contain",
      },
    ],
    github: "https://github.com/Muhammad-Taqi-Dev/mini-compiler-python",
    featured: false,
  },
  {
    title: "LUDO Board Game",
    slug: "ludo-board-game",
    subtitle: "Ludo in C++ with a computer opponent",
    role: "Data structures course project, team of 3",
    period: "Mar 2024 – May 2024",
    description:
      "A Ludo game in C++ where the board is a circular linked list, so moving a piece is O(1), plus a computer opponent that goes for captures.",
    features: [
      "Problem: Ludo's looping board and branching home paths are awkward to model with plain arrays.",
      "What I did: Modelled the board as circular linked lists and wrote an AI opponent that prioritises captures.",
      "Result: O(1) piece moves and a computer opponent that actually competes.",
    ],
    technologies: ["C++", "Data Structures", "Algorithms", "OOP", "Windows.h"],
    screens: [
      {
        src: "/work/ludo-board-game/board.png",
        width: 571,
        height: 526,
        title: "The board, in a console",
        caption:
          "The board is drawn with console colours. Each square is a node in a circular linked list, so moving a piece is just following next pointers.",
        alt: "Coloured Ludo board drawn in a Windows console, with a turn prompt asking which piece to move.",
        fit: "contain",
      },
      {
        src: "/work/ludo-board-game/ai-turn.png",
        width: 571,
        height: 417,
        title: "Computer opponent's turn",
        caption:
          "Any player can be computer-controlled. Here the AI player rolls and moves on its own.",
        alt: "Console board during an AI player's turn, showing its dice roll.",
        fit: "contain",
      },
      {
        src: "/work/ludo-board-game/title.png",
        width: 512,
        height: 401,
        title: "Title screen",
        caption: "Players are set up at the start, each as a person or the computer.",
        alt: "LUDO title screen in console block letters with the project credits and player setup prompts.",
        fit: "contain",
      },
    ],
    github: "https://github.com/Muhammad-Taqi-Dev/DSA-Semproj",
    featured: false,
  },
  {
    title: "Flappy Bird Console Game",
    slug: "flappy-bird-console-game",
    subtitle: "Console game in C++",
    period: "Jan 2024 – Feb 2024",
    description:
      "A console game in C++ built around OOP, with pixel-level collision detection and saved high scores. Runs at 60 FPS.",
    features: [
      "Problem: Getting smooth movement and accurate collisions inside a text console.",
      "What I did: Designed a class for each game object, a pixel-level hitbox system, and file I/O for high scores.",
      "Result: Smooth 60 FPS gameplay and high scores that persist between runs.",
    ],
    technologies: ["C++", "OOP", "olcConsoleGameEngine", "Game Dev"],
    screens: [
      {
        src: "/work/flappy-bird-console-game/class-diagram.png",
        width: 1077,
        height: 657,
        title: "Class design",
        caption:
          "The game class extends the engine and overrides its two hooks: OnUserCreate for setup and OnUserUpdate for each frame. All game state (velocity, gravity, obstacles, score) lives on the subclass.",
        alt: "UML diagram: FlappyBird inherits from olcConsoleGameEngine and overrides OnUserCreate and OnUserUpdate; its fields include acceleration, velocity, gravity, obstacles and score.",
        fit: "contain",
      },
    ],
    github: "https://github.com/Muhammad-Taqi-Dev/Flappy-Bird-Game-Using-OOP",
    featured: false,
  },
  {
    title: "NLP Sentiment Analysis",
    slug: "nlp-sentiment-analysis",
    subtitle: "Three-way sentiment classifier for Amazon food reviews",
    period: "Nov 2023 – Dec 2023",
    description:
      "Classifies Amazon food reviews as positive, neutral or negative. Logistic Regression and an SVM both reach 79% accuracy on about 42,000 held-out reviews, and a Streamlit app wraps the trained models.",
    features: [
      "Problem: The reviews were heavily skewed: about 440,000 positive against roughly 80,000 negative and 40,000 neutral, so a naive model could score well by ignoring the smaller classes.",
      "What I did: Cleaned and vectorised the text, rebalanced the training data with SMOTE, and trained Logistic Regression and a linear SVM on the same features. I compared them on precision, recall and F1 per class, not just overall accuracy.",
      "Result: Both models reach 79% accuracy and 0.79 weighted F1. Neutral is the hard class (F1 about 0.61), since neutral reviews read a lot like mild positives or negatives. The SVM took 353 minutes to train against 2 for Logistic Regression for the same score, so Logistic Regression is the one worth deploying.",
    ],
    technologies: ["Python", "NLP", "Scikit-learn", "SMOTE", "Streamlit", "SVM"],
    screens: [
      {
        src: "/work/nlp-sentiment-analysis/model-accuracy.png",
        width: 989,
        height: 590,
        title: "Two models, same score",
        caption:
          "Logistic Regression and SVM land on the same accuracy (0.79). The difference is training time: about 2 minutes against almost 6 hours.",
        alt: "Bar chart comparing accuracy (0.79) and loss (0.21) for Logistic Regression and SVM.",
        fit: "contain",
      },
      {
        src: "/work/nlp-sentiment-analysis/class-balance.png",
        width: 597,
        height: 455,
        title: "The imbalance",
        caption:
          "Positive reviews outnumber negative about 5 to 1 and neutral about 10 to 1, which is why the training data was rebalanced.",
        alt: "Bar chart of review counts: about 440,000 positive, 80,000 negative and 40,000 neutral.",
        fit: "contain",
      },
      {
        src: "/work/nlp-sentiment-analysis/word-cloud.png",
        width: 819,
        height: 819,
        title: "What the reviews talk about",
        caption:
          "Most frequent words after cleaning: taste, great, product, love, dog food, green tea.",
        alt: "Word cloud dominated by 'taste', 'like', 'great product', 'dog food' and 'green tea'.",
        fit: "contain",
      },
    ],
    github: "https://github.com/Muhammad-Taqi-Dev/NLP-CCP",
    featured: false,
  },
  {
    title: "DSA Practice Repository",
    slug: "dsa-practice-repository",
    subtitle: "My LeetCode solutions, organised by pattern",
    period: "Ongoing",
    description:
      "240+ LeetCode problems across 25+ patterns in C++ and Python, organised by topic so I can revise quickly before interviews.",
    features: [
      "Problem: Random practice left gaps in the patterns that interviews actually test.",
      "What I did: Grouped solutions by pattern, with clean, versioned code in C++ and Python.",
      "Result: A reference I can revise from quickly, and a public record of steady practice.",
    ],
    technologies: ["C++", "Python", "Algorithms", "Data Structures", "LeetCode"],
    github: "https://github.com/Muhammad-Taqi-Dev/DSA---LeetCode",
    featured: false,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
