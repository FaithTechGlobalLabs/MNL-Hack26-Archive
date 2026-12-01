/*
  FaithTech Metro Manila Hackathon Archive: the single data file.
  Add a project = add one object to `projects`. Add a year = add an entry to `events`.
  Loaded as a plain script (not fetch) so the page also works when opened straight from disk.

  Fields
    shot      image in shots/ (omit if none; the card shows a "screenshot wanted" tile)
    shotFit   "cover" for desktop screenshots, "phone" for tall mobile ones
    status    "seeking-contributors" | "active" | "archived"
    checks    filled from GitHub on 2026-12-01; re-check before inviting contributors
*/
window.HACKATHON_ARCHIVE = {
  events: [
    {
      id: "2026",
      name: "FaithTech Metro Manila Hackathon 2026",
      date: "2026-11-30",
      dateLabel: "Monday, Nov. 30, 2026",
      venue: "BlankSpace Co-Working, Marikina City",
      theme: "Love your neighbor as yourself. Then build like it. (Mark 12:31)"
    }
  ],
  projects: [
    {
      event: "2026",
      slug: "churchdesk",
      project: "ChurchDesk",
      team: "Faith Stack",
      lead: "Kyle",
      members: ["Karl Christian", "Faisal", "Alden Kyle", "Kyle"],
      challenge: "Challenge 1",
      award: null,
      summary: "Church management for Philippine churches of any size: members, official records, a restricted finance ledger, events, volunteers and reports. It runs on an Android phone or any browser.",
      stack: ["React", "TypeScript", "Vite", "PostgreSQL"],
      repo: "https://github.com/kylecarandang/churchdesk",
      demo: null,
      deck: null,
      shot: null,
      status: "seeking-contributors",
      checks: { license: null, description: false, demo: false, readmeSetup: true }
    },
    {
      event: "2026",
      slug: "omnes",
      project: "Omnes",
      team: "Uncle J's",
      lead: null,
      members: ["Justine Nicolie", "Jemuel Villar", "John Lhenald", "Julian", "Jay"],
      challenge: null,
      award: "Most Creative",
      summary: "A phone-first app that helps Filipino families prepare for Sunday together. A teacher enters the week's topic, and children get short daily activities that each end with a question to talk over with Nanay or Tatay.",
      stack: ["React", "TypeScript", "Vite", "Playwright"],
      repo: "https://github.com/EliteKnight17-lordran/omnes",
      demo: "https://omnes-eosin.vercel.app",
      deck: null,
      shot: "shots/omnes.jpg",
      shotFit: "phone",
      status: "seeking-contributors",
      checks: { license: null, description: false, demo: true, readmeSetup: true }
    },
    {
      event: "2026",
      slug: "abidedaily",
      project: "AbideDaily · In the Margins",
      team: "Wool",
      lead: "Jose Jardin",
      members: ["Jenree", "Sean", "Christian Gabriel", "Jose"],
      challenge: null,
      award: "Most Collaborative",
      summary: "A Monday-to-Saturday fellowship journal: a cross-church feed for prayer requests and testimonies, a daily Gospel reading in a stitched journal, and a weekly rhythm of check-ins.",
      stack: ["React", "JavaScript", "Vite", "Firebase", "Python"],
      repo: "https://github.com/josejardin/faithtech",
      demo: "https://faithtech.vercel.app/",
      deck: null,
      shot: "shots/abidedaily.jpg",
      shotFit: "cover",
      status: "seeking-contributors",
      checks: { license: null, description: false, demo: true, readmeSetup: true }
    },
    {
      event: "2026",
      slug: "jchurchkiosk",
      project: "J Church Community Kiosk",
      team: "Discern",
      lead: "John Calvin",
      members: ["Patrick", "Gilbert", "John Calvin", "Jasper"],
      challenge: null,
      award: null,
      summary: "An anonymous touchscreen kiosk for the church lobby: community posts, prayer requests and assistance requests with reference codes, plus an admin dashboard for follow-up.",
      stack: ["Python", "CustomTkinter"],
      repo: "https://github.com/Vinnichu/jchurchkiosk",
      demo: null,
      demoNote: "Desktop app: run it locally",
      deck: null,
      shot: null,
      status: "seeking-contributors",
      checks: { license: null, description: false, demo: false, readmeSetup: true }
    },
    {
      event: "2026",
      slug: "faithconnex",
      project: "FaithConneX",
      team: "FaithConneX",
      lead: "Mark Angel",
      members: ["Noe", "Mark Angel", "Dave", "Roi", "Jham"],
      challenge: "Challenge 5 · Church Connectivity & Collaboration",
      award: "Most Redemptive",
      summary: "Connecting churches, sharing blessings. A map and feed where churches post what they need and what they can offer (skills, equipment, supplies, knowledge), then start coordinating.",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      repo: "https://github.com/kingsmark16/FaithConneX",
      demo: "https://faithconnex-aldrisheeshs-projects.vercel.app/",
      deck: null,
      shot: "shots/faithconnex.jpg",
      shotFit: "phone",
      status: "seeking-contributors",
      checks: { license: null, description: false, demo: true, readmeSetup: true }
    },
    {
      event: "2026",
      slug: "bayanihan-church-admin",
      project: "Bayanihan Church Admin",
      team: "Concat Coders",
      lead: "Ruzniel M.",
      members: ["Cayril", "Jhaynie", "Lorens", "Ruzniel", "Girom"],
      challenge: null,
      award: null,
      summary: "One calm workspace for small church teams: members, services, announcements, tasks and notes, instead of spreadsheets and group chats. Comes with a seeded demo church.",
      stack: ["Node.js", "Express", "EJS", "SQLite"],
      repo: "https://github.com/Bulaong-RuznielM/FaithTech_2026_The_Concat_Coders",
      demo: "https://faithtech.328300.xyz/",
      deck: null,
      shot: "shots/bayanihan-church-admin.jpg",
      shotFit: "cover",
      status: "seeking-contributors",
      checks: { license: "MIT", description: true, demo: true, readmeSetup: true }
    }
  ]
};
