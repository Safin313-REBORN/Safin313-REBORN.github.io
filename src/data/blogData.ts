export type BlogPostCategory = 'Hackathons & Awards' | 'Research & AI' | 'Milestones';

export interface BlogPostImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  subtitle: string;
  category: BlogPostCategory;
  date: string;
  readTime: string;
  postType: 'Original Post' | 'Featured Recognition' | 'Co-Authored Post';
  authorNote?: string;
  excerpt: string;
  caption: string;
  linkedinUrl: string;
  featured?: boolean;
  images: BlogPostImage[];
  tags: string[];
}

export const BLOG_CATEGORIES = [
  'All',
  'Hackathons & Awards',
  'Research & AI',
  'Milestones',
] as const;

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'aethermind-2026-phase-1-chops',
    title: 'Team Alpha Nexus — Phase 1 Completed at AETHERMIND 2026 (Chops)',
    subtitle: 'Building Chops — a Bangla-first AI farming companion for the National Innovation Challenge',
    category: 'Milestones',
    date: '30 December 2026',
    readTime: '2 min read',
    postType: 'Co-Authored Post',
    authorNote: 'Team Alpha Nexus · Team Leader / Developer / Researcher (with Mohammad Saad Abrar & Fahim Shariar)',
    excerpt:
      'Team Alpha Nexus officially completed Phase 1 of Aethermind 2026 representing DIU — building Chops, a Bangla-first AI farming companion with photo-based crop disease and soil screening, hyper-local weather alerts, and voice-assisted guidance.',
    caption: `Proud to share that our team, Team Alpha Nexus, has officially completed Phase 1 of Aethermind 2026! 🚀

Representing Daffodil International University in this journey has been an energizing and rewarding experience. From shaping our initial concept and tackling tough technical challenges to refining our submission under tight deadlines, every step pushed us to think bigger and sharper.

More than the official certification, this milestone belongs to the teamwork behind the scenes. The brainstorming sessions, late-night iteration sprints, constructive debates, and constant support made the entire process worth it. Grateful to be building alongside an incredible crew:

Team Alpha Nexus:
Saharia Hassan Safin – Team Leader / Developer / Researcher
Mohammad Saad Abrar – Developer / Researcher
Fahim Shariar (me) – Communicator

For Phase 1, we built Chops, focused on For Phase 1, we built Chops, a Bangla-first AI farming companion that empowers farmers with photo-based crop disease and soil screening, hyper-local weather alerts, voice-assisted guidance aligned with official agricultural guidelines, and direct access to local agriculture officers..

Huge thanks to the Aethermind 2026 organizers, mentors, and everyone supporting student builders to learn, collaborate, and innovate.

Walking away inspired, grateful, and more motivated than ever to keep building. On to the next milestone! 💡`,
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7543973167468494848/',
    featured: true,
    images: [
      {
        src: '/assets/blog/aethermind-phase1-1.jpg',
        alt: 'Three Team Alpha Nexus members together after completing Aethermind 2026 Phase 1',
        caption: 'Team Alpha Nexus (Saharia Hassan Safin, Mohammad Saad Abrar & Fahim Shariar) representing DIU.',
      },
      {
        src: '/assets/blog/aethermind-phase1-2.jpg',
        alt: 'Aethermind 2026 portal displaying downloadable Phase 1 certificate cards for Team Alpha Nexus',
        caption: 'Aethermind 2026 official portal showing Phase 1 certificates ready to download and share.',
      },
      {
        src: '/assets/blog/aethermind-phase1-3.jpg',
        alt: 'AETHERMIND 2026 Certificate of Participation presented to Saharia Hassan Safin',
        caption: 'BRACU BUCC AETHERMIND 2026 Certificate of Participation — Saharia Hassan Safin.',
      },
      {
        src: '/assets/blog/aethermind-phase1-4.jpg',
        alt: 'AETHERMIND 2026 Certificate of Participation presented to Fahim Shariar',
        caption: 'BRACU BUCC AETHERMIND 2026 Certificate of Participation — Fahim Shariar.',
      },
      {
        src: '/assets/blog/aethermind-phase1-5.jpg',
        alt: 'AETHERMIND 2026 Certificate of Participation presented to Mohammad Saad Abrar',
        caption: 'BRACU BUCC AETHERMIND 2026 Certificate of Participation — Mohammad Saad Abrar.',
      },
    ],
    tags: ['Aethermind2026', 'TeamAlphaNexus', 'Chops AI', 'AgriTech', 'DIU', 'MilestoneUnlocked'],
  },
  {
    id: 'ai-builders-congress-finalist-transify-2',
    title: 'Team Alpha Nexus — Finalist at International AI Builders Congress 2026',
    subtitle: 'Showcasing Transify 2.0: AI-Powered Sign Language, Braille & Clinical Triage',
    category: 'Hackathons & Awards',
    date: '28 December 2026',
    readTime: '2 min read',
    postType: 'Original Post',
    authorNote: 'Team Alpha Nexus · Developer & Lead (with Sadia Alam Showrna, Saad Abrar Afick & Prothama Das)',
    excerpt:
      'Team Alpha Nexus was selected as a Finalist at the AI Builders Congress 2026, showcasing Transify 2.0 — unifying real-time ASL/BdSL translation, Optical Braille OCR, bilingual Speech/TTS, and WHO/Merck clinical triage.',
    caption: `Proud to share that our team, Team Alpha Nexus, was selected as a Finalist at the AI Builder Congress! 🚀
Attending the congress and being in a room full of passionate AI builders, founders, and researchers was genuinely unforgettable. From pitching our ideas and exchanging feedback with mentors to connecting with people solving real-world problems, every moment pushed us to think bigger and sharper.

More than the finalist recognition, this milestone belongs to the teamwork behind the scenes. The brainstorming sessions, late-night iteration sprints, tough debates, and constant support made the entire journey worth it. Grateful to have stood on that stage with an incredible crew:

Team Alpha Nexus:
• Saharia Hassan Safin (me) – Developer and Lead
• Sadia Alam Showrna – Lead presenter
• Saad Abrar Afick – Developer
• Prothama Das – Communication expert

At the event, we showcased Transify 2.0: AI-Powered Sign Language, Braille & Clinical Triage Platform, focused on Transify 2.0 bridges communication and emergency healthcare gaps for Deaf, blind, and non-verbal communities by unifying real-time ASL/BdSL Sign Language translation, Optical Braille OCR, bilingual Speech/TTS, and WHO/Merck clinical triage into one free, hardware-free, edge-native platform.

Huge thanks to CloudCamp Bangladesh, the judges, mentors, and volunteers for putting together such an energizing platform for builders to learn, connect, and grow.
Walking away inspired, grateful, and more motivated than ever to keep building. On to the next milestone! 💡`,
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7543226698675310592/',
    featured: true,
    images: [
      {
        src: '/assets/blog/ai-builders-finalist-1.jpg',
        alt: 'Team Alpha Nexus at their demo table during AI Builders Congress 2026',
        caption: 'Team Alpha Nexus presenting at the demo table in front of the AI Builders Congress banner.',
      },
      {
        src: '/assets/blog/ai-builders-finalist-2.jpg',
        alt: 'AI Builders Congress lanyard badge next to laptop and event booklet',
        caption: 'Official AI Builder badge alongside our demo setup and event kit.',
      },
      {
        src: '/assets/blog/ai-builders-finalist-3.jpg',
        alt: 'Certificate of Participation for Saharia Hassan Safin at International AI Builders Congress 2026',
        caption: 'Certificate of Participation presented to Saharia Hassan Safin (Team Alpha Nexus).',
      },
      {
        src: '/assets/blog/ai-builders-finalist-4.jpg',
        alt: 'Main stage at AI Builders Congress 2026 with CloudCamp Bangladesh branding',
        caption: 'Main stage of the International AI Builders Congress 2026 hosted by CloudCamp Bangladesh.',
      },
      {
        src: '/assets/blog/ai-builders-finalist-5.jpg',
        alt: 'Wide overhead view of the packed AI Builders Congress auditorium',
        caption: 'Hundreds of AI builders, founders, and researchers gathered on Congress Day.',
      },
      {
        src: '/assets/blog/ai-builders-finalist-6.jpg',
        alt: 'Team Alpha Nexus holding their four AI Builder lanyard badges together',
        caption: 'All four Team Alpha Nexus badges united after pitching Transify 2.0.',
      },
      {
        src: '/assets/blog/ai-builders-finalist-7.jpg',
        alt: 'Group selfie of Team Alpha Nexus smiling at the AI Builders Congress venue',
        caption: 'Behind-the-scenes moment with the full Team Alpha Nexus crew.',
      },
    ],
    tags: ['AIBuilderCongress', 'TeamAlphaNexus', 'Transify 2.0', 'HealthSphere AI', 'CloudCamp', 'IdeaToUnicorn'],
  },
  {
    id: 'ctrl-v-hackathon-winner-shongjog',
    title: 'Winner — Ctrl+V International Hackathon with SHONGJOG',
    subtitle: 'Competing globally alongside 225 participants using AI to expand accessibility',
    category: 'Hackathons & Awards',
    date: 'December 2026',
    readTime: '1 min read',
    postType: 'Featured Recognition',
    authorNote: 'Featured by AR/VR & Game Development Lab, DIU · Mentor: Md. Hasanuzzaman Dipu',
    excerpt:
      'Named a Winner at the Ctrl+V International Hackathon among 225 participants globally for developing SHONGJOG — an accessibility-aware emergency response and coordination platform.',
    caption: `Thank you, AR/VR & Game development Lab_DIU

We are delighted to announce that Saharia Hassan Safin, a student from the Department of Computer Science and Engineering and a member of the AR/VR & Game Development Lab at Daffodil International University, has been named a Winner at the Ctrl+V International Hackathon.

Competing online alongside 225 participants globally under the theme of using AI and technology to break barriers and expand access, Safin developed SHONGJOG—an accessibility-aware emergency response and coordination platform.`,
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7533446763291230210/',
    images: [
      {
        src: '/assets/blog/ctrl-v-hackathon-winner-shongjog.jpg',
        alt: 'Official Ctrl+V International Hackathon Winner poster for Saharia Hassan Safin and project SHONGJOG',
        caption: 'Winner poster by AR/VR & Game Development Lab, DIU — SHONGJOG (Mentor: Md. Hasanuzzaman Dipu).',
      },
    ],
    tags: ['Ctrl+V Hackathon', 'Winner', 'SHONGJOG', 'Accessibility AI', 'DIU AR/VR Lab'],
  },
  {
    id: 'bonnaagam-ai-research-poster-2026',
    title: 'BonnaAgam AI — 8th Place at DIU Research Poster Competition 2026',
    subtitle: 'An AI-Enabled Digital Twin for Multi-Regime Flood Forecasting in Bangladesh',
    category: 'Research & AI',
    date: '15 November 2026',
    readTime: '2 min read',
    postType: 'Co-Authored Post',
    authorNote: 'Team BonnaAgam AI · Co-authored with Saad Abrar Afick & Fahim Shariar',
    excerpt:
      'Secured 8th position among 31 finalist teams at DIU Research Poster Competition 2026 presenting BonnaAgam AI — combining XGBoost, Bi-LSTM, hydrological modelling, and satellite flood mapping.',
    caption: `I’m proud to share that my team, BonnaAgam AI, secured 8th position among 31 teams in the final round of the Research Poster Competition 2026 at Daffodil International University!

On 15 November 2026, we presented our research titled:
“BonnaAgam AI: An AI-Enabled Digital Twin for Multi-Regime Flood Forecasting in Bangladesh.”

Bangladesh faces different types of flooding, including riverine floods, flash floods, and coastal inundation. Our research explores how Artificial Intelligence and Digital Twin technology can be integrated to develop a unified, region-aware flood forecasting and impact assessment framework.

The proposed system combines XGBoost, Bidirectional LSTM, hydrological modelling, and satellite-based flood mapping to forecast water levels, simulate inundation, and identify potential impacts on vulnerable populations, roads, bridges, and essential infrastructure.

Our goal is to transform complex environmental data into actionable, location-specific early warnings that can support disaster preparedness and climate resilience across Bangladesh.

This journey has been a valuable learning experience, allowing us to explore the intersection of AI, geospatial technologies, hydrology, and real-world challenges.

I'm truly grateful to my teammates Saharia Hassan Safin and Fahim Shariar for their dedication, collaboration, and hard work in bringing this research to life.

Special thanks to our mentors and the organizers, particularly the Department of Computer Science and Engineering, Daffodil International University for providing us with the opportunity to present and discuss our research.

Proud of what we've achieved together, and motivated to keep learning, researching, and building solutions that can make a meaningful impact.`,
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531829456160608257/',
    images: [
      {
        src: '/assets/blog/bonnaagam-ai-poster-1.jpg',
        alt: 'Team members presenting the BonnaAgam AI research poster to a judge at DIU',
        caption: 'Presenting our Digital Twin flood forecasting architecture to the evaluation judge.',
      },
      {
        src: '/assets/blog/bonnaagam-ai-poster-2.jpg',
        alt: 'Three BonnaAgam AI teammates standing in front of their research poster',
        caption: 'Team BonnaAgam AI at the DIU Research Poster Competition 2026 final round.',
      },
    ],
    tags: ['BonnaAgamAI', 'DigitalTwin', 'FloodForecasting', 'XGBoost & Bi-LSTM', 'ClimateResilience', 'DIU CSE'],
  },
  {
    id: 'alpha-nexus-congress-day-selection',
    title: 'From Idea to Final Stage — Alpha Nexus Selected for Congress Day',
    subtitle: 'Selected among 450 finalist teams at International AI Builders Congress 2026',
    category: 'Milestones',
    date: 'November 2026',
    readTime: '1 min read',
    postType: 'Original Post',
    authorNote: 'Team Alpha Nexus · HealthSphere AI Domain',
    excerpt:
      'Team Alpha Nexus earned a spot among the 450 finalist teams at the International AI Builders Congress 2026 with Transify 2.0 under the HealthSphere AI domain.',
    caption: `From an idea to the final stage — Alpha Nexus is going to Congress Day!

We are thrilled and proud to announce that Team Alpha Nexus has been selected as one of the 450 finalist teams at the International AI Builders Congress 2026, organized by Idea to Unicorn.

Our project, Transify 2.0, under the domain HealthSphere AI, has earned its place among the selected teams, and we are now preparing to showcase our innovation on Congress Day.

This achievement is not just a milestone for us—it’s a reminder that bold ideas, teamwork, dedication, and the courage to build can take us one step closer to creating meaningful impact through AI.

The journey is far from over. The next chapter begins on December 26, 2026, at DIU Ashulia Campus, Dhaka. We are ready to learn, build, innovate, and represent our vision.

One team. One vision. Endless possibilities.
Team Alpha Nexus — Let's build the future with AI.`,
    linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531372088733917185/',
    images: [
      {
        src: '/assets/blog/alpha-nexus-selection-1.jpg',
        alt: 'Team Alpha Nexus promotional graphic featuring portraits of all four members',
        caption: 'Team Alpha Nexus official lineup ahead of Congress Day 2026.',
      },
      {
        src: '/assets/blog/alpha-nexus-selection-2.jpg',
        alt: 'AI Builders Congress 2026 final round selection table highlighting Team Alpha Nexus',
        caption: 'Official final round selection listing for Transify 2.0 under HealthSphere AI.',
      },
    ],
    tags: ['AlphaNexus', 'AIBuildersCongress2026', 'HealthSphereAI', 'Transify2', 'Finalist', 'BuildWithAI'],
  },
];
