// Every project lives here as data rather than as markup.
// Adding another project means adding an object, not copying JSX.

export const projects = [
  {
    id: "renew-admin",
    ref: "RP-2026 · E-COMMERCE",
    status: "Live",
    title: "Renew Placenta Website & Admin CMS",
    subtitle: "Herbal beauty products · Catalog & role-based admin",
    image: "/images/renew-admin.png",
    imageAlt:
      "Renew Placenta public product catalog and role-based admin dashboard",
    summary:
      "A public product catalog and secure admin CMS built for Renew Placenta Herbal Beauty Products. Customers browse products by category with direct Shopee and Lazada links, while authorized staff manage inventory, site content, and customer inquiries.",
    points: [
      "Secured the admin panel with email-based 2FA OTP verification via Brevo, 8-hour session timeouts, and Owner/Editor/Support role permissions",
      "Built full product and content management with Cloudinary image uploads, stock toggles, category filtering, and an owner-only activity audit log",
      "Added a customer inquiry inbox with automatic email notifications and direct reply workflows",
    ],
    tech: ["React", "Node", "Express", "MongoDB", "Cloudinary"],
    repo: "https://github.com/MonDev883/renew-placenta-app",
    demo: "https://renew-placenta.vercel.app",
    demoLabel: "Live site",
    note: "Live on Vercel & Render — first load may take a moment after inactivity.",
  },

  {
    id: "financial-assistance",
    ref: "FA-2026 · CIVIC",
    status: "Live",
    title: "Financial Assistance System",
    subtitle: "City government · Application to payout",
    image: "/images/fas-dashboard.png",
    imageAlt:
      "Staff dashboard showing an expanded application with applicant details and verification photo",
    summary:
      "Residents apply online through a shareable link — no account needed — with a selfie captured for identity verification. Staff review applications, schedule approved claimants into timed payout batches, and mark attendance before any payment is recorded.",
    points: [
      "Auth verifies against the database on every request, so deactivating a staff account revokes access immediately rather than at token expiry",
      "Notification failures are isolated from the request path — an SMS outage can't roll back a submitted application",
      "Audit log records every approval, payment and schedule change with the staff member, timestamp and IP",
    ],
    tech: ["React", "Node", "Express", "MongoDB", "Cloudinary"],
    repo: "https://github.com/MonDev883/financial-assistance-system",
    demo: "https://navotas-assistance-demo.netlify.app",
    demoLabel: "Live demo",
    note: "Free hosting — first load may take a minute to wake.",
  },

  {
    id: "pnp-accounting",
    ref: "JV-0001 · LEDGER",
    status: "Live",
    title: "PNP Accounting Portal",
    subtitle: "Double-entry bookkeeping · Approval workflow",
    image: "/images/pnp-dashboard.png",
    imageAlt:
      "Accounting dashboard showing income, expenses and net income totals",
    summary:
      "Journal entries are validated for debit/credit balance before submission, move through a draft → pending → posted approval chain, and roll up into four financial statements exportable as PDF or Excel.",
    points: [
      "General Ledger, Trial Balance, Income Statement and Balance Sheet generated from posted entries",
      "Accounts are deactivated, never deleted — posted entries keep their references and the audit trail stays intact",
      "Accounting periods can be locked to prevent edits after close",
    ],
    tech: ["Node", "Express", "MongoDB", "PDFKit", "ExcelJS"],
    repo: "https://github.com/MonDev883/pnp-accounting-portal",
    demo: "https://pnp-accounting-portal.onrender.com",
    demoLabel: "Live demo",
    note: "Free hosting — first load may take a minute to wake.",
  },

  {
    id: "duck-race",
    ref: "DR-2026 · CLASSROOM",
    status: "Live",
    title: "Duck Race Game",
    subtitle: "Moises Salvador Elementary School · Kindergarten",
    image: "/images/duck-race.png",
    imageAlt:
      "Duck race in progress — five ducks in coloured lanes with name labels",
    summary:
      "A classroom racing game for five- and six-year-olds. The teacher enters pupil names, ducks race across the water, and the winner answers a question in front of the class.",
    points: [
      "The race is deliberately random — every child has an equal chance, so the question is the winner's prize rather than the thing that decides who wins",
      "Text and lane sizes scale with the screen, so it reads from the back of a classroom as well as on a laptop",
      "Teachers add their own questions without touching the code — stored in the browser, no build step, works offline",
    ],
    tech: ["HTML", "CSS", "JavaScript", "localStorage"],
    repo: "https://github.com/MonDev883/Duck-Race-Game-Moises-Salvador-Elementary-School",
    demo: "https://mondev883.github.io/Duck-Race-Game-Moises-Salvador-Elementary-School/",
    demoLabel: "Play it",
    note: "Loads instantly — static hosting, no server.",
  },

  {
    id: "brgy-532",
    ref: "B532-2026 · GOV",
    status: "In Development",
    title: "Barangay 532 Management System",
    subtitle: "Local government · Public portal & admin dashboard",
    image: "/images/brgy-1.png",
    imageAlt: "Barangay 532 public assistance portal and administrative dashboard",
    summary:
      "A complete digital transformation for Barangay 532. The system handles public document requests, medical/financial assistance scheduling, and blotter records with a mobile-first public portal and a secure role-based administrative dashboard.",
    points: [
      "Engineered a custom HTML5 Canvas feature to generate and download appointment slips, successfully bypassing strict download restrictions in in-app browsers like Facebook Messenger",
      "Implemented a comprehensive Admin & Secretary dashboard to track, approve, and manage resident requests in real-time",
      "Built a secure resident verification system to prevent duplicate assistance applications",
    ],
    tech: ["React", "Node", "Express", "MongoDB", "Tailwind CSS"],
    repo: "https://github.com/MonDev883/brgy-532-system",
    demo: "",
    demoLabel: "Live demo",
    note: "In local development — source code and workflow documentation available on GitHub.",
  },
];