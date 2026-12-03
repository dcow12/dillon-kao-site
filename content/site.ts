// Everything about you that appears on the home page lives here.

export const site = {
  firstName: "Dillon",
  lastName: "Kao",
  tagline: "2nd year Computer Science & Math @ UVA",
  description:
    "Dillon Kao is a second-year Computer Science and Math student at the University of Virginia building across software, AI, and embedded systems.",

  // Add a profile photo later: put the file in /public (for example /public/me.jpg)
  // and set this to { src: "/me.jpg", alt: "Dillon Kao" }.
  avatar: null as { src: string; alt: string } | null,

  email: "dillonkao@gmail.com",

  // Shown as logo icons at the top of every page, followed by a copy-email icon.
  links: [
    { label: "GitHub", href: "https://github.com/dcow12", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dillonkao", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/kaodillon/", icon: "instagram" },
  ],

  about: [
    "I'm Dillon, a second-year Computer Science student at the University of Virginia. I like projects where software meets hardware: code that has to deal with real devices, real data, and the people using them.",
    "I'm most interested in software development, artificial intelligence, and embedded systems. Lately that has meant a native C++ engine that turns game controllers into a keyboard and mouse, experiments on whether a 70‑billion‑parameter language model can tell when it's being tested, and a single-cell dashboard for studying leptin resistance in the brain.",
    "I learn fastest by building, so I'm always picking up new skills, looking for interesting problems, and hoping to work with people who care about the details. If something here catches your eye, reach out.",
  ],

  // From your resume. Newest first; "Present" for ongoing roles. Logos live in /public/logos.
  // The home page shows the first `experiencePreview` entries; /experience shows them all.
  experiencePreview: 3,
  experience: [
    {
      role: "Data Analytics & Automation Intern",
      org: "ESG Real Estate Lab / ModeScore",
      logo: "/logos/esg-re-lab.png",
      mark: "",
      fill: false,
      dates: "Nov 2026 – Present",
      points: [
        "Automated analysis of 5 mobility metrics for a UVA sustainability assessment pilot by building a Python data pipeline.",
        "Evaluated walking and cycling access to 405 campus destinations using OpenStreetMap data and OSMnx.",
        "Found automation opportunities for 59% of 85 assessment metrics by comparing scoring requirements with available data.",
      ],
    },
    {
      role: "Independent Developer",
      org: "Roblox",
      logo: "/logos/roblox.png",
      mark: "",
      fill: true,
      dates: "June 2024 – Present",
      points: [
        "Build Roblox games in Lua, implementing player controls, gameplay systems, and interactive mechanics.",
        "Generated 55,000+ UGC sales and $5,500+ in DevEx revenue through 3D asset development and monetization.",
      ],
    },
    {
      role: "Webmaster Intern",
      org: "Taiwanese Student Association",
      logo: "/logos/tsa.png",
      mark: "",
      fill: false,
      dates: "Sept 2026 – Present",
      points: [
        "Develop and deploy React/TypeScript website features for a student organization drawing 200+ attendees, shipped through Vercel.",
        "Build reusable UI components, improve mobile responsiveness, and collaborate through Git-based workflows.",
      ],
    },
    {
      role: "Hardware Integration Subteam Member",
      org: "Solar Car Team",
      logo: "/logos/solar-car.png",
      mark: "",
      fill: false,
      dates: "Sept 2026 – Present",
      points: ["PCB design, schematic capture, and circuit layout in KiCad."],
    },
    {
      role: "Appropriations Member and Data Tooler",
      org: "UVA Student Council",
      logo: "/logos/student-council.png",
      mark: "",
      fill: true,
      dates: "Sept 2025 – Present",
      points: [
        "Automated funding data validation with a Python CSV-cleaning pipeline and Streamlit dashboard that flags missing records.",
      ],
    },
    {
      role: "Volunteer Classroom Consultant",
      org: "UVA VISAS",
      logo: "/logos/visas.png",
      mark: "",
      fill: true,
      dates: "Sept 2026 – Present",
      points: [
        "Coach English-as-a-second-language students on their class presentations, helping them structure ideas, practice delivery, and speak with confidence.",
      ],
    },
    {
      role: "Friendship Buddy and Board Member",
      org: "Friendship Circle of Virginia",
      logo: "/logos/friendship-circle.png",
      mark: "",
      fill: false,
      dates: "Dec 2021 – Present",
      points: [
        "Helped raise $5,000+ in donations by mentoring children with special needs through the Teen Buddy program and contributing to a fundraising feature.",
        "Raised about $500 for charity by organizing a cricket tournament featuring national-level players.",
      ],
    },
  ],

  funFacts: [
    "I love playing the piano.",
    "My all-you-can-eat sushi record is 130 pieces.",
    "I'm a Roblox developer.",
  ],
} as const;
