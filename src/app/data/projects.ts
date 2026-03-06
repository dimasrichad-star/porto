export interface Project {
  id: string;
  title: string;
  category: 'Logo' | 'Illustration' | 'Social Media Design' | 'UI/UX';
  image: string;
  description: string;
  client: string;
  year: string;
  role: string;
  challenge: string;
  solution: string;
  outcome: string;
  mockups: string[];
}

export const projects: Project[] = [
  {
    id: 'modern-brand-identity',
    title: 'Modern Brand Identity',
    category: 'Logo',
    image: 'https://images.unsplash.com/photo-1753037366208-be3fba467e48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsb2dvJTIwZGVzaWduJTIwbWluaW1hbHxlbnwxfHx8fDE3NzE1NjMyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'A minimal yet bold brand identity for a tech startup',
    client: 'TechFlow',
    year: '2025',
    role: 'Brand Designer',
    challenge: 'Create a brand identity that stands out in the competitive tech space while maintaining sophistication and simplicity.',
    solution: 'Developed a geometric logo system with dynamic color gradients and a flexible design language that adapts across digital and print mediums.',
    outcome: 'The new identity increased brand recognition by 300% and helped secure Series A funding.',
    mockups: [
      'https://images.unsplash.com/photo-1762787863004-767d5d7eac07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZGluZyUyMGlkZW50aXR5JTIwZGVzaWdufGVufDF8fHx8MTc3MTQ3NzYyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1633533447057-56ccf997f4fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMHBhY2thZ2luZyUyMGRlc2lnbnxlbnwxfHx8fDE3NzE1NjMyNTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
  {
    id: 'abstract-narrative',
    title: 'Abstract Narrative',
    category: 'Illustration',
    image: 'https://images.unsplash.com/photo-1736175549681-c24c552da1e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGlsbHVzdHJhdGlvbiUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MTU2MzI1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'A series of vibrant, abstract illustrations exploring digital emotions',
    client: 'Personal Project',
    year: '2024',
    role: 'Illustrator',
    challenge: 'Express complex emotional states through abstract visual language without relying on figurative representation.',
    solution: 'Created a unique visual vocabulary using fluid shapes, vibrant color palettes, and dynamic compositions that evoke specific feelings.',
    outcome: 'Featured in Digital Arts Magazine and commissioned for multiple editorial projects.',
    mockups: [
      'https://images.unsplash.com/photo-1545181824-24c265f8fd48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaWxsdXN0cmF0aW9uJTIwYXJ0fGVufDF8fHx8MTc3MTU1NzU5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1770581939371-326fc1537f10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwZGVzaWduJTIwcG9zdGVyfGVufDF8fHx8MTc3MTU1MjA2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
  {
    id: 'social-revolution',
    title: 'Social Revolution',
    category: 'Social Media Design',
    image: 'https://images.unsplash.com/photo-1661246627088-d6a600aa9261?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGNyZWF0aXZlJTIwZGVzaWdufGVufDF8fHx8MTc3MTUyMDU5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Dynamic social media campaign for a sustainable fashion brand',
    client: 'EcoThread',
    year: '2025',
    role: 'Social Media Designer',
    challenge: 'Create visually striking content that educates audiences about sustainability while maintaining brand aesthetic.',
    solution: 'Developed a cohesive visual system with bold typography, earthy gradients, and motion graphics that tell compelling stories.',
    outcome: 'Campaign reached 2M+ impressions and increased engagement by 450%.',
    mockups: [
      'https://images.unsplash.com/photo-1759215524484-89c8d7ae28f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN0YWdyYW0lMjBzb2NpYWwlMjBwb3N0JTIwZGVzaWdufGVufDF8fHx8MTc3MTU2MzI1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1732120529252-6829835e7468?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduZXIlMjB3b3Jrc3BhY2UlMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NzE1MTgxNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
  {
    id: 'mindful-app',
    title: 'Mindful App',
    category: 'UI/UX',
    image: 'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzcxNDY2OTg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'A meditation app designed for the modern minimalist',
    client: 'Calm Minds',
    year: '2024',
    role: 'Product Designer',
    challenge: 'Design an interface that promotes calm and focus while being intuitive and engaging for daily use.',
    solution: 'Created a serene UI with soft gradients, thoughtful animations, and gesture-based interactions that feel natural and meditative.',
    outcome: 'App Store Featured App with 4.8★ rating and 500K+ downloads in first quarter.',
    mockups: [
      'https://images.unsplash.com/photo-1559028012-481c04fa702d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwdWklMjB1eCUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzE1NjMyNTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1630522790858-50b4ef44944b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzcxNTAyOTI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
  {
    id: 'quantum-identity',
    title: 'Quantum Identity',
    category: 'Logo',
    image: 'https://images.unsplash.com/photo-1762787863004-767d5d7eac07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZGluZyUyMGlkZW50aXR5JTIwZGVzaWdufGVufDF8fHx8MTc3MTQ3NzYyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Futuristic logo system for quantum computing research lab',
    client: 'QuantaLab',
    year: '2025',
    role: 'Brand Designer',
    challenge: 'Visualize complex quantum concepts in an accessible, memorable mark.',
    solution: 'Abstract geometric forms suggesting quantum entanglement with a vibrant holographic color system.',
    outcome: 'Identity adopted across international research facilities and won Red Dot Award.',
    mockups: [
      'https://images.unsplash.com/photo-1753037366208-be3fba467e48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsb2dvJTIwZGVzaWduJTIwbWluaW1hbHxlbnwxfHx8fDE3NzE1NjMyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1633533447057-56ccf997f4fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMHBhY2thZ2luZyUyMGRlc2lnbnxlbnwxfHx8fDE3NzE1NjMyNTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
  {
    id: 'digital-dreams',
    title: 'Digital Dreams',
    category: 'Illustration',
    image: 'https://images.unsplash.com/photo-1545181824-24c265f8fd48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaWxsdXN0cmF0aW9uJTIwYXJ0fGVufDF8fHx8MTc3MTU1NzU5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Editorial illustrations for tech magazine series',
    client: 'Wired Magazine',
    year: '2024',
    role: 'Illustrator',
    challenge: 'Create visually compelling artwork that complements in-depth tech articles.',
    solution: 'Surreal digital compositions blending technology and nature with dreamlike quality.',
    outcome: 'Series shared 50K+ times on social media, leading to ongoing monthly commission.',
    mockups: [
      'https://images.unsplash.com/photo-1736175549681-c24c552da1e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGlsbHVzdHJhdGlvbiUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MTU2MzI1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1770581939371-326fc1537f10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwZGVzaWduJTIwcG9zdGVyfGVufDF8fHx8MTc3MTU1MjA2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
  {
    id: 'content-studio',
    title: 'Content Studio',
    category: 'Social Media Design',
    image: 'https://images.unsplash.com/photo-1759215524484-89c8d7ae28f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN0YWdyYW0lMjBzb2NpYWwlMjBwb3N0JTIwZGVzaWdufGVufDF8fHx8MTc3MTU2MzI1M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Instagram content series for creative studio',
    client: 'Studio Flux',
    year: '2025',
    role: 'Creative Director',
    challenge: 'Stand out in a saturated creative market with authentic, scroll-stopping content.',
    solution: 'Bold typographic treatments combined with experimental photography and behind-the-scenes storytelling.',
    outcome: 'Follower growth of 12K in 3 months, multiple viral posts with 100K+ likes.',
    mockups: [
      'https://images.unsplash.com/photo-1661246627088-d6a600aa9261?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGNyZWF0aXZlJTIwZGVzaWdufGVufDF8fHx8MTc3MTUyMDU5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1732120529252-6829835e7468?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduZXIlMjB3b3Jrc3BhY2UlMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NzE1MTgxNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
  {
    id: 'nexus-platform',
    title: 'Nexus Platform',
    category: 'UI/UX',
    image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwdWklMjB1eCUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzE1NjMyNTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Enterprise collaboration platform redesign',
    client: 'Nexus Corp',
    year: '2024',
    role: 'Lead UX Designer',
    challenge: 'Simplify complex enterprise workflows while maintaining powerful functionality.',
    solution: 'Modular design system with contextual navigation, smart widgets, and AI-assisted features.',
    outcome: 'Reduced task completion time by 40%, increased daily active users by 65%.',
    mockups: [
      'https://images.unsplash.com/photo-1630522790858-50b4ef44944b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ24lMjBtb2NrdXB8ZW58MXx8fHwxNzcxNTAyOTI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzcxNDY2OTg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    ],
  },
];
