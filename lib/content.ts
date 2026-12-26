export type Link = { label: string; href: string };

export type Project = {
  title: string;
  summary: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  link: Link;
};

export const projects: Project[] = [
  {
    title: "SP Industrielles",
    summary:
      "Freelance work: an online catalogue for a company that sells industrial automation equipment and electrical services.",
    image: "/images/work/sp-industrielles.webp",
    width: 1600,
    height: 909,
    alt: "SP Industrielles home page with equipment categories such as instrumentation, signaling and automation",
    link: { label: "Visit the site", href: "https://www.spindustrielles.ma/" },
  },
  {
    title: "CleMoPi",
    summary:
      "A kick-scooter rental platform: an analytics dashboard for the operator and a phone app for riders.",
    image: "/images/work/clemopi.webp",
    width: 1024,
    height: 645,
    alt: "CleMoPi analytics dashboard on a laptop beside the rider app on a phone",
    link: { label: "Visit the site", href: "https://clemopi.vercel.app/" },
  },
  {
    title: "Hyperflix",
    summary: "A streaming platform for movies and TV shows.",
    image: "/images/work/hyperflix.webp",
    width: 1600,
    height: 916,
    alt: "Hyperflix landing page over a wall of film posters",
    link: { label: "Read the code", href: "https://github.com/Achraf-ahrach/Hyperflix" },
  },
  {
    title: "PingPong",
    summary:
      "Multiplayer Pong with real-time chat over WebSockets. A single-page app in vanilla JavaScript on a Django and PostgreSQL backend.",
    image: "/images/work/pingpong.webp",
    width: 1301,
    height: 658,
    alt: "A PingPong match in progress, score three to four, on a neon city background",
    link: { label: "Read the code", href: "https://github.com/JosepharDev/ft_transcendence" },
  },
  {
    title: "VibeLink",
    summary: "A real-time dating app with matching in the style of Tinder.",
    image: "/images/work/vibelink.webp",
    width: 1600,
    height: 909,
    alt: "VibeLink landing page with the line Where Vibe Collide",
    link: { label: "Read the code", href: "https://github.com/hamzazaouya/VibeLink" },
  },
];

export const systems: { title: string; summary: string; stack: string; href?: string }[] = [
  {
    title: "Lightweight Nginx",
    summary: "An HTTP/1.1 web server written from the RFCs, with Nginx-style configuration.",
    stack: "C++",
  },
  {
    title: "Cloud-1",
    summary: "Server deployment automated across cloud machines.",
    stack: "Ansible, Docker",
    href: "https://github.com/Achraf-ahrach/cloud-1",
  },
  {
    title: "IoT Kubernetes",
    summary: "Kubernetes cluster deployments for IoT.",
    stack: "Kubernetes",
    href: "https://github.com/Achraf-ahrach/to-kubernetes",
  },
  {
    title: "Red Tetris",
    summary: "Tetris for several players at once, in the browser.",
    stack: "JavaScript",
    href: "https://github.com/Achraf-ahrach/red-tetris",
  },
];

export const experience = [
  {
    period: "2026",
    title: "YoBarber",
    role: "Building the product",
    text: "A live queue and booking platform for barbershops, on Android, iOS and the web.",
  },
  {
    period: "Sep 2024 – Nov 2025",
    title: "Freelance software developer",
    role: "SP Industrielles",
    text: "Built the website the company uses to present industrial automation equipment and related services online.",
  },
  {
    period: "Aug 2024 – Feb 2025",
    title: "Full-stack developer, internship",
    role: "CORELAB, UM6P",
    text: "Developed the frontend and backend of four internal platforms: HSE, CORELAB, LIMS and U-Reserve.",
  },
  {
    period: "2022 – 2025",
    title: "Software engineering",
    role: "1337, 42 Network",
    text: "Peer-to-peer, project-based training: algorithms, C and C++, software design and web development.",
  },
];

export const skills = [
  {
    title: "Interfaces",
    text: "Responsive, accessible screens that load fast.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "RTK Query"],
  },
  {
    title: "Backends",
    text: "APIs, authentication and data that stays consistent.",
    items: ["Node.js", "Express", "REST", "GraphQL", "WebSocket", "PostgreSQL", "MySQL", "Drizzle ORM"],
  },
  {
    title: "Systems",
    text: "The layer underneath, and getting it to production.",
    items: ["C", "C++", "Python", "Docker", "Git", "AWS", "Azure", "GCP", "Cloudflare"],
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  lead: string;
  description: string;
  facts: { label: string; value: string }[];
  links: Link[];
  images: { src: string; width: number; height: number; alt: string }[];
  sections: { title: string; text?: string; points?: { title: string; text: string }[] }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "yobarber",
    title: "YoBarber",
    lead: "Clients see their place in the barbershop queue from their phone, and walk in when it is their turn.",
    description:
      "How YoBarber replaces the barbershop waiting line with a live queue and booking platform for Android, iOS and the web.",
    facts: [
      { label: "Year", value: "2026" },
      { label: "Platforms", value: "Android, iOS, web" },
      { label: "Web stack", value: "Next.js, TypeScript, Supabase, React Query" },
      { label: "Languages", value: "English, French, Arabic" },
    ],
    links: [
      { label: "Visit yobarber.app", href: "https://yobarber.app" },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.yobarber.app.v2",
      },
    ],
    images: [
      {
        src: "/images/work/yobarber-phones.webp",
        width: 1148,
        height: 1125,
        alt: "Three YoBarber screens: sign in, the barber's daily queue, and analytics",
      },
    ],
    sections: [
      {
        title: "The problem",
        text: "You arrive at the barbershop and wait without knowing when your turn is. The barber, meanwhile, juggles walk-ins, calls and bookings with no single view of the day.",
      },
      {
        title: "Two sides of one queue",
        points: [
          {
            title: "For clients",
            text: "Find a barber, book a slot or join the live queue, then follow your position. Notifications say when you are next, and let you confirm, skip or swap.",
          },
          {
            title: "For barbers",
            text: "Bookings and walk-ins sit in one list. The barber calls the next client, opens or closes the queue, and sees how the shop is doing in analytics.",
          },
        ],
      },
      {
        title: "Running the platform",
        text: "A web admin dashboard sits behind the app. It is where new barbers are approved and accounts are managed.",
        points: [
          {
            title: "Live activity without refetching everything",
            text: "The activity feed listens to Supabase Realtime. Events are debounced and deduplicated, so a busy moment does not redraw the whole page.",
          },
          {
            title: "Pages that appear quickly",
            text: "React Query caches what was already loaded, and each widget loads on its own behind a skeleton.",
          },
        ],
      },
    ],
  },
  {
    slug: "um6p-corelab",
    title: "Lab platforms at UM6P",
    lead: "Internal tools that took laboratory work at the university into one place on the web.",
    description:
      "Six months as a full-stack developer at CORELAB, UM6P, building HSE, LIMS and U-Reserve with Next.js and PostgreSQL.",
    facts: [
      { label: "Dates", value: "Aug 2024 – Feb 2025" },
      { label: "Role", value: "Full-stack developer, internship" },
      { label: "Stack", value: "Next.js, PostgreSQL, Drizzle ORM, RTK Query, Zod" },
      { label: "Delivery", value: "Docker, Git" },
    ],
    links: [{ label: "Open Lab HSE", href: "https://Lab-hse.um6p.ma" }],
    images: [
      {
        src: "/images/work/u-reserve.webp",
        width: 1600,
        height: 909,
        alt: "U-Reserve sign-in page beside a photo of the UM6P campus walkway",
      },
      {
        src: "/images/work/hse.webp",
        width: 1600,
        height: 909,
        alt: "Lab HSE sign-in page beside a photo of the UM6P campus walkway",
      },
    ],
    sections: [
      {
        title: "Three platforms",
        points: [
          {
            title: "LIMS",
            text: "The laboratory information management system. It tracks samples, organises lab workflows, and notifies the people involved in real time. Access depends on role.",
          },
          {
            title: "U-Reserve",
            text: "Reservations for shared research resources. A dashboard shows requests, approvals and what is available now.",
          },
          {
            title: "HSE",
            text: "The health, safety and environment platform for the labs.",
          },
        ],
      },
      {
        title: "How they are built",
        points: [
          {
            title: "One way in",
            text: "People sign in with their UM6P email. The REST APIs behind each platform are secured with JWT.",
          },
          {
            title: "Types from database to screen",
            text: "Drizzle ORM keeps queries and migrations type-safe, and Zod validates what comes in.",
          },
          {
            title: "Less waiting on the network",
            text: "RTK Query manages server state and caches API responses in the interface.",
          },
        ],
      },
      {
        title: "Why there is no demo",
        text: "These are internal university systems, so the code is private and the screens behind the sign-in are not shown here.",
      },
    ],
  },
];
