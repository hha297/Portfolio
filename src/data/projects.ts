export type ProjectLink = {
  label: string;
  href: string;
};

export type FeaturedProject = {
  id: string;
  number: string;
  name: string;
  category: string;
  tagline: string;
  highlight?: string;
  description: string;
  accent: string;
  accentSoft: string;
  logo?: string;
  website?: ProjectLink;
  source?: ProjectLink;
  linkedin?: ProjectLink;
  facebook?: ProjectLink;
  stack: string[];
  features: string[];
  screenshots: { src: string; alt: string; label: string; portrait?: boolean }[];
};

export const projects: FeaturedProject[] = [
  {
    id: "notoria",
    number: "01",
    name: "Notoria",
    category: "Full-stack Developer / Founder",
    tagline:
      "A private language-learning workspace built around your own material.",
    highlight: "~50 early users · Stripe subscriptions · Multi-format I/O",
    description:
      "Notoria is a language-learning platform organized around language-specific workspaces. Learners collect vocabulary, capture scraps, write theory notes, and practise with flashcards, quizzes, writing, listening, and speaking — connected in one product loop rather than scattered tools.",
    accent: "#9B7BFF",
    accentSoft: "rgba(155, 123, 255, 0.16)",
    logo: "/logos/notoria.png",
    website: { label: "Visit notoria.fi", href: "https://notoria.fi/" },
    source: { label: "Source", href: "https://github.com/hha297/Notoria" },
    linkedin: {
      label: "Follow on LinkedIn",
      href: "https://www.linkedin.com/company/notoria-fi/",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Drizzle",
      "Stripe",
      "Docker",
      "OpenAI",
      "AssemblyAI",
    ],
    features: [
      "Built language-specific workspaces with vocabulary entries covering meanings, examples, tags, and primary/secondary senses",
      "Shipped spaced-repetition flashcards plus quiz modes (multiple choice, fill-in blanks, match pairs, type-the-answer) generated from the learner’s own material",
      "Added writing practice and worksheets with AI vocabulary assistance, writing feedback, and an activity-based Learning Coach",
      "Delivered audio/video transcription and AI-generated listening exercises with AssemblyAI and OpenAI",
      "Implemented realtime speaking practice using Stream Video and OpenAI Realtime",
      "Built CSV / PDF / DOCX import-export with parsing, field mapping, and AI-assisted extraction, plus validated JSON backup and restore",
      "Established Stripe billing for Pro and Premium with verified webhooks, subscription access controls, and AI usage quotas",
    ],
    screenshots: [
      {
        src: "/projects/notoria/hero.png",
        alt: "Notoria product hero overview",
        label: "Hero",
      },
      {
        src: "/projects/notoria/vocabulary.png",
        alt: "Notoria vocabulary workspace with word bank and filters",
        label: "Vocabulary",
      },
      {
        src: "/projects/notoria/exercise.png",
        alt: "Notoria exercise practice interface",
        label: "Exercise",
      },
      {
        src: "/projects/notoria/ai-tutor.jpg",
        alt: "Notoria AI tutor feature",
        label: "AI Tutor",
      },
      {
        src: "/projects/notoria/pro-premium.jpg",
        alt: "Notoria Pro and Premium plans",
        label: "Plans",
      },
      {
        src: "/projects/notoria/banner.jpg",
        alt: "Notoria brand banner",
        label: "Brand",
      },
    ],
  },
  {
    id: "trackwise",
    number: "02",
    name: "Trackwise",
    category: "Full-stack Developer / Mobile Product Development",
    tagline:
      "Nutrition, workouts, and progress tracking in one mobile-first product.",
    highlight: "Shipped to Google Play · Native Android widgets · Supabase RLS",
    description:
      "Trackwise is a nutrition and fitness application for logging meals, scanning barcodes, training from an exercise library, setting personal goals, and reviewing progress trends. It is built as an Expo/React Native app with a Supabase backend and companion web packages.",
    accent: "#00D95F",
    accentSoft: "rgba(0, 217, 95, 0.14)",
    logo: "/logos/trackwise.png",
    website: {
      label: "Visit trackwise.one",
      href: "https://www.trackwise.one/",
    },
    source: { label: "Source", href: "https://github.com/hha297/Trackwise" },
    linkedin: {
      label: "Follow on LinkedIn",
      href: "https://www.linkedin.com/company/trackwise-one/",
    },
    facebook: {
      label: "Follow on Facebook",
      href: "https://www.facebook.com/profile.php?id=61597397750684",
    },
    stack: [
      "Expo",
      "React Native",
      "TypeScript",
      "NativeWind",
      "Supabase",
      "PostgreSQL",
      "TanStack Query",
      "Zustand",
      "Cloudinary",
      "Next.js",
    ],
    features: [
      "Built a daily food diary with search, recent foods, custom entries, meal logging, and live calorie/macro progress against personal targets",
      "Integrated camera barcode scanning with Open Food Facts lookup so products can be confirmed by serving size, meal, and date",
      "Designed workout flows with an exercise library, templates, active sessions, set tracking, and estimated calorie burn",
      "Shipped guided goal setup for lose / maintain / gain with editable daily calorie and macronutrient targets",
      "Added progress dashboards for 7 / 30 / 90-day nutrition, training, and body-measurement trends",
      "Implemented account tooling with JSON export/import, multi-language support, and secure account deletion via Edge Functions",
      "Structured the product as an Expo mobile app with Supabase Auth/Postgres/RLS plus companion admin and marketing web packages",
    ],
    screenshots: [
      {
        src: "/projects/trackwise/hero.png",
        alt: "Trackwise marketing hero and feature overview",
        label: "Hero",
      },
      {
        src: "/projects/trackwise/food-log.jpg",
        alt: "Trackwise food log marketing visual",
        label: "Food log",
        portrait: true,
      },
      {
        src: "/projects/trackwise/food-scan.jpg",
        alt: "Trackwise food barcode scanning flow",
        label: "Scan",
        portrait: true,
      },
      {
        src: "/projects/trackwise/add-food.jpg",
        alt: "Trackwise add food visual",
        label: "Add food",
        portrait: true,
      },
      {
        src: "/projects/trackwise/workout.jpg",
        alt: "Trackwise workout tracking visual",
        label: "Workout",
        portrait: true,
      },
      {
        src: "/projects/trackwise/progres.jpg",
        alt: "Trackwise progress trends visual",
        label: "Progress",
        portrait: true,
      },
    ],
  },
  {
    id: "thehiddengems",
    number: "03",
    name: "The Hidden Gems",
    category: "Full-stack Developer / Web & Mobile",
    tagline:
      "An open-community location-discovery platform across web and mobile.",
    highlight: "Web & Mobile shared codebase · PostGIS + Mapbox GL",
    description:
      "The Hidden Gems is an open-community location-discovery platform supporting public spot submissions, interactive map search, saved spots, and social feeds — backed by a shared codebase across web and mobile.",
    accent: "#5658D8",
    accentSoft: "rgba(86, 88, 216, 0.14)",
    logo: "/logos/thehiddengems.png",
    website: {
      label: "Visit thehiddengems.net",
      href: "https://thehiddengems.net/",
    },
    source: {
      label: "Source",
      href: "https://github.com/hha297/TheHiddenGems",
    },
    stack: [
      "Next.js",
      "Expo",
      "React Native",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "PostGIS",
      "Mapbox GL",
      "Cloudinary",
    ],
    features: [
      "Built an open-community location-discovery platform across web (Next.js) and mobile (Expo / React Native) with a shared codebase, unified domain types, and validation schemas",
      "Implemented interactive Mapbox GL map search and geospatial radius queries backed by PostgreSQL and PostGIS",
      "Shipped public spot submission flows, community feeds, saved spots, and place reviews",
      "Engineered signed media upload pipelines with Cloudinary for user-submitted place photography",
      "Enforced Supabase row-level access control and real-time notifications across user and community interactions",
      "Added content moderation workflows to review submissions and protect user-generated data",
    ],
    screenshots: [
      {
        src: "/projects/thehiddengems/location-discovery.png",
        alt: "The Hidden Gems location discovery overview",
        label: "Discovery",
      },
      {
        src: "/projects/thehiddengems/map.png",
        alt: "The Hidden Gems interactive map search",
        label: "Map",
      },
      {
        src: "/projects/thehiddengems/list.png",
        alt: "The Hidden Gems community feed and spot list",
        label: "Feed",
      },
      {
        src: "/projects/thehiddengems/add-place.png",
        alt: "The Hidden Gems public spot submission flow",
        label: "Add spot",
      },
      {
        src: "/projects/thehiddengems/place-review.png",
        alt: "The Hidden Gems place details and reviews",
        label: "Review",
      },
      {
        src: "/projects/thehiddengems/sign-in.png",
        alt: "The Hidden Gems authentication screen",
        label: "Sign in",
      },
    ],
  },
];
