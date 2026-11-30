export type Founder = {
    name: string;
    role: string;
    focus: string;
    bio: string;
    photo: string;
    photoAlt: string;
    /** Per-photo tuning: CSS filter for the portrait, and face framing for the small avatar. */
    tone: string;
    avatar: { position: string; origin: string; scale: number };
    /** Full LinkedIn profile URL. Leave empty until confirmed; links render only when set. */
    linkedin: string;
};

/** Shared background, shown once above both founder cards. */
export const foundersIntro = 'We studied computer science together at SRM Institute of Science and Technology and co-authored research in medical image segmentation. Between us, we’ve shipped production AI in banking, built models on clinical data and worked inside an insurance pricing team. Now we’re putting all of it to work on freight, building alongside the forwarders who use what we make.';

export const founders: Founder[] = [
    {
        name: 'Indresh',
        role: 'Co-founder',
        focus: 'Engineering · product & customers',
        bio: 'Engineer and co-founder, building the product hands-on. Previously built AI models on heart signals and medical images, then worked with a health-insurance pricing team, which is where the economics of pricing decisions first got interesting. Now also owns positioning and time with freight forwarders, turning what their teams need into what ships next.',
        photo: '/team/indresh-studio.jpg',
        photoAlt: 'Portrait of Indresh, co-founder of Matiq Labs',
        tone: 'grayscale(1) contrast(.9) brightness(1.32)',
        avatar: { position: '50% 30%', origin: '56% 42%', scale: 1.9 },
        linkedin: 'https://www.linkedin.com/in/indreshmr/',
    },
    {
        name: 'Haryshwa Ganesh',
        role: 'Co-founder',
        focus: 'Engineering · AI & system architecture',
        bio: 'Engineer and co-founder, building the product hands-on. Previously an AI engineer in banking, shipping production retrieval (RAG) systems, and first author on research adapting large vision models to medical image segmentation. Now owns the technical core: the AI systems and the architecture that keeps them reliable at scale.',
        photo: '/team/haryshwa.jpg',
        photoAlt: 'Portrait of Haryshwa Ganesh, co-founder of Matiq Labs',
        tone: 'grayscale(1) brightness(.86) contrast(1.06)',
        avatar: { position: '50% 0%', origin: '48% 22%', scale: 2.3 },
        linkedin: 'https://www.linkedin.com/in/haryshwa-ganesh/',
    },
];
