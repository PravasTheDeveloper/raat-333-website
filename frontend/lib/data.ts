/**
 * Single source of truth for everything the site shows: text, links, images.
 *
 * - Replacing artwork: change the *Url fields below, then set
 *   `siteConfig.demoImageTint` to false.
 * - Connecting the API: see lib/api.ts. Components never need to change.
 */
import type {
  Character,
  Episode,
  EpisodeFilter,
  EpisodeStatus,
  FaqItem,
  GhostWalker,
  NavLink,
  Rule,
} from "./types";

// Labels used by interactive components live in a small file of their own, so the
// browser downloads only those and not every episode and character.
export * from "./ui-text";

const FACEBOOK_URL = "https://www.facebook.com/Raat333Golpo";

/** Fixed seeds keep the photos stable; grayscale lets them share one moonlit tint. */
const demoImage = (seed: string, width: number, height: number) =>
  `https://picsum.photos/seed/${seed}/${width}/${height}?grayscale`;

/* ------------------------------------------------------------------ */
/* Site                                                                */
/* ------------------------------------------------------------------ */

export const siteConfig = {
  name: "রাত ৩:৩৩",
  handle: "@Raat333Golpo",
  tagline: "প্রতি রাতে নতুন ভয়",
  description:
    "রাত ৩:৩৩ বাংলা থ্রিডি কার্টুন ভূতের গল্পের সিরিজ। দাদু হারুর উঠোনে বসে শোনো নিশি, শাঁকচুন্নি, পেত্নী আর স্কন্ধকাটার গল্প। প্রতিদিন রাত ৯টায়।",
  keywords: [
    "রাত ৩:৩৩",
    "ভূতের গল্প",
    "বাংলা ভূতের গল্প",
    "ভূতের কার্টুন",
    "বাংলা থ্রিডি কার্টুন",
    "নিশির ডাক",
    "শাঁকচুন্নি",
    "Raat 333",
    "Raat333Golpo",
  ],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  facebookUrl: FACEBOOK_URL,
  heroUrl: demoImage("raat333-n5", 1440, 810),
  ogImageUrl: demoImage("raat333-n5", 1200, 630),
  aboutImageUrl: demoImage("raat333-moyal", 1200, 900),
  /** Blue moonlight wash over the grayscale demo photos. Set to false for real artwork. */
  demoImageTint: true,
  /** Tiny dark-blue gradient shown while any image loads. */
  blurDataUrl:
    "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiA5Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMyMzM0NTQiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMwYjExMjAiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMTYiIGhlaWdodD0iOSIgZmlsbD0idXJsKCNnKSIvPjwvc3ZnPg==",
  /** Daily release time. Bangladesh is UTC+6 all year. */
  schedule: { hour: 21, minute: 0, utcOffsetMinutes: 360 },
} as const;

export const navLinks: NavLink[] = [
  { label: "হোম", href: "/", segment: null },
  { label: "পর্ব", href: "/episodes", segment: "episodes" },
  { label: "চরিত্র", href: "/characters", segment: "characters" },
  { label: "সিরিজ নিয়ে", href: "/about", segment: "about" },
];

/* ------------------------------------------------------------------ */
/* Interface text                                                      */
/* ------------------------------------------------------------------ */

export const heroText = {
  cta: "ফেসবুকে দেখো",
  scrollHint: "পর্বগুলো দেখো",
  countdownTitle: "পরের পর্ব আসতে বাকি",
  countdownNote: "প্রতিদিন রাত ৯টা, বাংলাদেশ সময়",
};

export const countdownUnits = {
  days: "দিন",
  hours: "ঘণ্টা",
  minutes: "মিনিট",
  seconds: "সেকেন্ড",
};

export const episodesText = {
  title: "গল্প চলছে",
  subtitle: "একটাই গ্রাম, একটাই গল্প। প্রতি রাতে এক পর্ব করে এগোয়।",
  pageTitle: "সব পর্ব",
  pageSubtitle: "প্রথম রাত থেকে শুরু করো, নাহয় যেখানে থেমেছিলে সেখান থেকে।",
  upcomingTitle: "শীঘ্রই আসছে",
  upcomingSubtitle: "দরজাগুলো এখনো বন্ধ। সময় হলে নিজেই খুলবে।",
  filterLabel: "পর্ব বাছাই করো",
  episodeLabel: "পর্ব",
  minutesLabel: "মিনিট",
  watch: "ফেসবুকে দেখো",
  notify: "এলে খবর চাই",
  details: "পুরো পাতা খোলো",
  watched: "দেখেছ",
  cast: "এই পর্বে আছে",
  story: "গল্পটা",
  opensIn: "খুলতে বাকি",
  anyMoment: "যেকোনো মুহূর্তে আসছে",
  dateUnknown: "তারিখ জানানো হবে",
  lockedNote: "এই পর্বের দরজা এখনো বন্ধ। ফেসবুক পেজ ফলো করে রাখো, খুললেই জানতে পারবে।",
  previous: "আগের পর্ব",
  next: "পরের পর্ব",
  backToAll: "সব পর্ব",
  empty: "এখানে এখন কোনো পর্ব নেই।",
  seeAll: "সব পর্ব দেখো",
  showMore: "আরও পর্ব দেখাও",
};

export const episodeStatusLabels: Record<EpisodeStatus, string> = {
  published: "প্রকাশিত",
  upcoming: "শীঘ্রই আসছে",
};

export const episodeFilters: { value: EpisodeFilter; label: string }[] = [
  { value: "all", label: "সব" },
  { value: "published", label: "প্রকাশিত" },
  { value: "upcoming", label: "শীঘ্রই আসছে" },
];

export const charactersText = {
  title: "গ্রামের লোকজন",
  subtitle: "সবাইকে চেনা মনে হবে। একজন বাদে।",
  selectorLabel: "চরিত্র বাছাই করো",
};

export const rulesText = {
  // \u2060 keeps the suffix on the same line as the number.
  title: "রাত ৩:৩৩-\u2060এর তিন নিয়ম",
  subtitle: "দাদু হারু গল্প শুরুর আগে রোজ মনে করিয়ে দেন।",
};

export const faqText = {
  title: "যা সবাই জিজ্ঞেস করে",
  subtitle: "উত্তর না পেলে ফেসবুক পেজে লিখে দাও।",
};

export const footerText = {
  warning: "সাড়া দিও না!",
  warningNote: "রাতে কেউ নাম ধরে ডাকলে মনে রেখো।",
  copyright: "© রাত ৩:৩৩। সব গল্প ও চরিত্র কাল্পনিক।",
};

export const aboutText = {
  title: "সিরিজ নিয়ে",
  subtitle: "ছোটবেলায় শোনা ভূতের গল্পগুলো, এবার থ্রিডি কার্টুনে।",
  imageAlt: "রাতের গ্রামের দৃশ্য",
  sections: [
    {
      heading: "গল্পটা কোথা থেকে এল",
      paragraphs: [
        "লোডশেডিং হলে উঠোনে মাদুর পড়ত। হারিকেনের আলোয় কেউ একজন গলা নামিয়ে বলতেন, ‘জানিস, ওই বটগাছটায় কে থাকে?’ রাত ৩:৩৩ সেই সন্ধ্যাগুলোকে ফিরিয়ে আনার চেষ্টা।",
        "প্রতিটি পর্বে বাংলার লোককথার একেকটা ভূত আসে। তাদের সঙ্গে থাকে একটা গ্রাম, কয়েকটা চেনা মুখ, আর দাদু হারুর গল্প।",
      ],
    },
    {
      heading: "কেন রাত ৩:৩৩",
      paragraphs: [
        "দাদু হারুর দেয়ালঘড়িটা রোজ রাতে ঠিক ৩:৩৩-এ থেমে যায়। কেউ জানে না কেন। শুধু জানে, ওই সময়টায় জেগে থাকা ভালো না।",
        "গল্পের সব অদ্ভুত ঘটনা ঘটে সেই থেমে যাওয়া মিনিটটার ভেতরে।",
      ],
    },
    {
      heading: "কোথায় দেখবে",
      paragraphs: [
        "প্রথম সিজন চলছে আমাদের ফেসবুক পেজে, প্রতিদিন রাত ৯টায়। পেজটা ফলো করে রাখলে কোনো পর্ব বাদ যাবে না।",
      ],
    },
  ],
  cta: "ফেসবুকে দেখো",
};

export const notFoundText = {
  title: "এই পথে কেউ থাকে না",
  description:
    "যে পাতাটা খুঁজছ সেটা নেই। পেছন থেকে কেউ ডাকলে তাকিও না, সোজা বাড়ি ফিরে যাও।",
  home: "বাড়ি ফিরে যাও",
  episodes: "পর্বগুলো দেখো",
};

/* ------------------------------------------------------------------ */
/* Episodes                                                            */
/* ------------------------------------------------------------------ */

export const episodes: Episode[] = [
  {
    number: 0,
    slug: "porichiti-porbo",
    title: "পরিচিতি পর্ব",
    hook: "হারিকেন জ্বালো, দরজা লাগাও। দাদু হারু গল্প শুরু করছেন।",
    synopsis: [
      "গ্রামের শেষ মাথায় দাদু হারুর উঠোন। রোজ রাতে সেখানে সবাই গোল হয়ে বসে, আর দাদু গল্প বলেন। কিন্তু তাঁর দেয়ালঘড়িটা প্রতি রাতে ঠিক ৩:৩৩-এ থেমে যায়।",
      "এই পর্বে চিনে নাও গ্রামটাকে, গ্রামের মানুষগুলোকে, আর সেই তিনটি নিয়মকে।",
    ],
    durationMinutes: 3,
    status: "published",
    posterUrl: demoImage("raat333-n16", 1280, 720),
    watchUrl: FACEBOOK_URL,
    characterIds: ["haru", "rakib", "moyna", "tuku"],
  },
  {
    number: 1,
    slug: "nishir-dak",
    title: "নিশির ডাক",
    hook: "মাঝরাতে মায়ের গলায় কে ডাকে? মা তো পাশেই ঘুমিয়ে।",
    synopsis: [
      "রাকিবের ঘুম ভাঙে নিজের নাম শুনে। গলাটা মায়ের। কিন্তু মা তো ঘরেই ঘুমিয়ে আছেন, আর ডাকটা আসছে বাঁশবাগানের দিক থেকে।",
      "একবার ডেকেছে। দুবার ডেকেছে। দাদু বলেছিলেন, তিনবার না ডাকলে সাড়া দিতে নেই। রাকিব কি মনে রাখতে পারবে?",
    ],
    durationMinutes: 6,
    status: "published",
    posterUrl: demoImage("raat333-batash", 1280, 720),
    watchUrl: FACEBOOK_URL,
    characterIds: ["nishi", "rakib", "haru"],
  },
  {
    number: 2,
    slug: "shankchunnir-shankha",
    title: "শাঁকচুন্নির শাঁখা",
    hook: "পুকুরপাড়ে কুড়িয়ে পাওয়া শাঁখাজোড়া কেউ ফেরত চায়।",
    synopsis: [
      "ভোরবেলা পুকুরঘাটে একজোড়া শাঁখা পড়ে ছিল। এত সুন্দর যে ময়না হাতে না পরে পারল না। সেদিন থেকে রোজ রাতে জানালার বাইরে শাঁখার টুংটাং শব্দ।",
      "বুড়ি দাদি শাঁখাটা দেখেই চিনলেন। আর চিনেই দরজায় খিল দিলেন।",
    ],
    durationMinutes: 7,
    status: "upcoming",
    releaseAt: "2027-01-01T21:00:00+06:00",
    posterUrl: demoImage("raat333-bhor", 1280, 720),
    watchUrl: FACEBOOK_URL,
    characterIds: ["moyna", "dadi", "haru"],
  },
  {
    number: 3,
    slug: "botgacher-petni",
    title: "বটগাছের পেত্নী",
    hook: "গাছতলায় যে মেয়েটা কাঁদছে, তার পায়ের পাতা উল্টো দিকে।",
    synopsis: [
      "হাট থেকে ফিরতে রাত হয়ে গেল। পুরোনো বটগাছটার নিচে একটা মেয়ে বসে কাঁদছে। টুকু এগিয়ে গেল সাহায্য করতে। কালু এক পাও নড়ল না।",
      "কুকুরেরা যা দেখে, মানুষ তা দেখে একটু দেরিতে।",
    ],
    durationMinutes: 7,
    status: "upcoming",
    releaseAt: "2027-01-02T21:00:00+06:00",
    posterUrl: demoImage("raat333-n41", 1280, 720),
    watchUrl: FACEBOOK_URL,
    characterIds: ["tuku", "kalu", "rakib"],
  },
  {
    number: 4,
    slug: "mecho-bhuter-pukur",
    title: "মেছো ভূতের পুকুর",
    hook: "মাছ হাতে একা ফিরছ? পেছনে কেউ নাকি গলায় বলল, ‘এঁকটা দিঁবি?’",
    synopsis: [
      "মাঝি চাচার জালে সেদিন এত মাছ উঠল যে নৌকা ভারী হয়ে গেল। ফেরার পথে ঝুড়িটা একটু একটু করে হালকা হতে লাগল। অথচ নৌকায় তিনি একা।",
      "মেছো ভূতকে তাড়ানো যায় না, শুধু খুশি করা যায়। কিন্তু তার খিদে যে মেটে না।",
    ],
    durationMinutes: 6,
    status: "upcoming",
    releaseAt: "2027-01-03T21:00:00+06:00",
    posterUrl: demoImage("raat333-purono-bari", 1280, 720),
    watchUrl: FACEBOOK_URL,
    characterIds: ["majhi", "tuku", "kalu"],
  },
  {
    number: 5,
    slug: "skondhokata",
    title: "স্কন্ধকাটা",
    hook: "রেললাইনের ধারে সে রোজ হাঁটে। নিজের মাথাটা খুঁজছে।",
    synopsis: [
      "শেষ ট্রেন চলে যাওয়ার পরও লাইনের ওপর লণ্ঠন হাতে কেউ হেঁটে যায়। দূর থেকে মানুষই মনে হয়। কাছে এলে বোঝা যায়, কাঁধের ওপর কিছু নেই।",
      "রাকিব আর টুকু বাজি ধরেছিল, রাতে রেললাইন পার হবে। ঘড়িতে তখন ৩:৩২।",
    ],
    durationMinutes: 8,
    status: "upcoming",
    releaseAt: "2027-01-04T21:00:00+06:00",
    posterUrl: demoImage("raat333-n26", 1280, 720),
    watchUrl: FACEBOOK_URL,
    characterIds: ["rakib", "tuku", "haru"],
  },
];

/* ------------------------------------------------------------------ */
/* Characters                                                          */
/* ------------------------------------------------------------------ */

export const characters: Character[] = [
  {
    id: "haru",
    name: "দাদু হারু",
    role: "গল্পের কথক",
    quote: "গল্পটা শুনতে চাস? আগে দরজাটা লাগিয়ে আয়।",
    description:
      "গ্রামের সবচেয়ে বুড়ো মানুষ, আর সবচেয়ে ভালো গল্প বলেন। হাতে সব সময় একটা হারিকেন। সব ভূতের নাম জানেন, শুধু একটার কথা উঠলে চুপ করে যান।",
    portraitUrl: demoImage("raat333-n3", 800, 1000),
  },
  {
    id: "nishi",
    name: "নিশি",
    role: "রাতের ডাক",
    quote: "শুধু একবার সাড়া দাও...",
    description:
      "তার নিজের কোনো গলা নেই। তাই সে ধার করে তোমার মায়ের, ভাইয়ের, বন্ধুর গলা। রাতে নাম ধরে ডাকে, আর যে সাড়া দেয় তাকে নিয়ে যায়।",
    portraitUrl: demoImage("raat333-n6", 800, 1000),
  },
  {
    id: "rakib",
    name: "রাকিব",
    role: "সাহসী, বা তাই ভাবে",
    quote: "ভূত বলে কিছু নেই। তবে টর্চটা দে তো।",
    description:
      "ভূতে বিশ্বাস করে না, এটা সে দিনে দশবার বলে। রাতে একবারও না। বিপদ দেখলে সবার আগে এগোয়, তারপর ভাবে।",
    portraitUrl: demoImage("raat333-bansh-jhar", 800, 1000),
  },
  {
    id: "moyna",
    name: "ময়না",
    role: "যে সব খেয়াল করে",
    quote: "তোমরা কেউ শুনলে না? আমি কিন্তু শুনেছি।",
    description:
      "চুপচাপ, কিন্তু চোখ এড়ায় না কিছুই। অন্যরা যখন দৌড়ায়, ময়না তখন দাঁড়িয়ে দেখে। সেই কৌতূহলই তাকে বারবার বিপদে ফেলে।",
    portraitUrl: demoImage("raat333-hariken", 800, 1000),
  },
  {
    id: "dadi",
    name: "বুড়ি দাদি",
    role: "টোটকার ভান্ডার",
    quote: "রাতে ওই নাম মুখে আনতে নেই, বাছা।",
    description:
      "আঁচলে সব সময় একমুঠো সরিষা আর একটা লোহার চাবি। কোন ভূত কীসে ভয় পায়, দাদির মুখস্থ। কীভাবে জানলেন, সেটা বলেন না।",
    portraitUrl: demoImage("raat333-chand-2", 800, 1000),
  },
  {
    id: "tuku",
    name: "টুকু",
    role: "দলের সবচেয়ে ছোট",
    quote: "আমি ভয় পাইনি! চোখে পোকা পড়েছিল।",
    description:
      "প্রশ্ন করতে করতে সবার মাথা খারাপ করে দেয়। ভূতের সঙ্গেও তার প্রথম কথা, ‘তোমার নাম কী?’ কখনো কখনো সেটাই কাজে লেগে যায়।",
    portraitUrl: demoImage("raat333-kash-bon", 800, 1000),
  },
  {
    id: "kalu",
    name: "কালু",
    role: "গ্রামের পাহারাদার কুকুর",
    quote: "ঘেউ! (মানে, ওদিকে যেও না।)",
    description:
      "কুচকুচে কালো, এক কান ভাঙা। কেউ তাকে পোষে না, তবু সে সবার সঙ্গে থাকে। কালু যেদিকে তাকিয়ে গরগর করে, সেদিকে না যাওয়াই ভালো।",
    portraitUrl: demoImage("raat333-nodi-2", 800, 1000),
  },
  {
    id: "majhi",
    name: "মাঝি চাচা",
    role: "নদীর মানুষ",
    quote: "নদীতে রাতে যে আলো দেখো, সব আলো নৌকার না।",
    description:
      "তিরিশ বছর ধরে একই নৌকা, একই ঘাট। রাতে খেয়া পার করেন, কিন্তু যাত্রীর পায়ের দিকে না তাকিয়ে নৌকায় তোলেন না।",
    portraitUrl: demoImage("raat333-n33", 800, 1000),
  },
];

/* ------------------------------------------------------------------ */
/* Ghosts walking through the hero                                     */
/* ------------------------------------------------------------------ */

/** Placeholder artwork. Swap imageUrl and lookImageUrl for the real characters. */
export const ghostWalkers: GhostWalker[] = [
  {
    id: "nishi",
    imageUrl: "/ghosts/nishi-walk.webp",
    lookImageUrl: "/ghosts/nishi-look.webp",
    width: 480,
    height: 960,
    size: 46,
    bottom: 19,
    // Stays faint behind the title, so the text is always readable.
    path: [
      { x: -12, fade: 0 },
      { x: 3, fade: 0.74, look: 6 },
      { x: 22, fade: 0.1 },
      { x: 66, fade: 0.1 },
      { x: 83, fade: 0.74, look: 5 },
      { x: 102, fade: 0 },
    ],
    speed: 2.2,
    delay: 0.3,
    rest: 6,
    gait: "glide",
    mobile: {
      size: 29,
      bottom: 52,
      path: [
        { x: -30, fade: 0 },
        { x: 4, fade: 0.7, look: 5 },
        { x: 62, fade: 0.7, look: 4 },
        { x: 104, fade: 0 },
      ],
      speed: 4,
    },
  },
  {
    id: "tuku",
    imageUrl: "/ghosts/tuku-walk.webp",
    lookImageUrl: "/ghosts/tuku-look.webp",
    width: 360,
    height: 463,
    size: 23,
    bottom: 18,
    path: [
      { x: 101, fade: 0 },
      { x: 84, fade: 0.74, look: 5 },
      { x: 70, fade: 0 },
    ],
    speed: 1.7,
    delay: 5,
    rest: 16,
    gait: "step",
  },
];

/* ------------------------------------------------------------------ */
/* Rules and FAQ                                                       */
/* ------------------------------------------------------------------ */

export const rules: Rule[] = [
  {
    number: 1,
    title: "তিনবার না ডাকলে সাড়া দিও না।",
    description: "নিশি দুবারের বেশি ডাকতে পারে না। তাই চেনা গলা হলেও অপেক্ষা করো।",
  },
  {
    number: 2,
    title: "পেছনে তাকিও না।",
    description: "পায়ের শব্দ শুনলে সোজা হাঁটো। যে পেছনে আছে, সে চায় তুমি তাকাও।",
  },
  {
    number: 3,
    title: "৩:৩৩-\u2060এ আলো নিভিও না।",
    description: "ঘড়ি আবার চলা পর্যন্ত হারিকেন জ্বালিয়ে রাখো। আলো নিভলে ওরা পথ চিনে ফেলে।",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "when",
    question: "নতুন পর্ব কখন আসে?",
    answer: "প্রতিদিন রাত ৯টায়, বাংলাদেশ সময়। হোম পাতার ঘড়িতে সব সময় বাকি সময়টা দেখা যায়।",
  },
  {
    id: "where",
    question: "কোথায় দেখতে পাব?",
    answer: "প্রথম সিজন চলছে আমাদের ফেসবুক পেজ @Raat333Golpo-তে। সাইটের সব ‘ফেসবুকে দেখো’ বোতাম সেখানেই নিয়ে যাবে।",
  },
  {
    id: "kids",
    question: "ছোটরা দেখতে পারবে?",
    answer: "এটা কার্টুন, তবে ভূতের গল্প। একদম ছোটদের সঙ্গে বড় কেউ বসে দেখলে ভালো হয়।",
  },
  {
    id: "true",
    question: "গল্পগুলো কি সত্যি?",
    answer: "ভূতগুলো বাংলার লোককথা থেকে নেওয়া। গ্রাম, মানুষ আর ঘটনাগুলো আমাদের বানানো। অন্তত আমরা তাই জানি।",
  },
  {
    id: "why-333",
    question: "রাত ৩:৩৩ কেন?",
    answer: "দাদু হারুর ঘড়িটা রোজ রাতে এই সময়েই থেমে যায়। কেন থামে, সেটা জানতে হলে গল্পগুলো দেখতে হবে।",
  },
];
