import { Testimonial, StatItem, FeatureItem, BenefitGroup, FaqItem, RescueAlert } from "./types";

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote: "Every day we see lost pets shared online, but there’s no centralized system to help reunite them faster.",
    author: "Maria Santos",
    role: "Fur Parent, Quezon City",
    tag: "Fur Parent",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "t2",
    quote: "Rescue operations become harder when volunteers, shelters, and donors are disconnected.",
    author: "Jay-R Mendoza",
    role: "Animal Rescuer, Manila Rescues",
    tag: "Animal Rescuer",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "t3",
    quote: "An app like this could help citizens report abuse cases faster and improve response times.",
    author: "Attorney Clara Diaz",
    role: "PAWS Active Advocate",
    tag: "Welfare Advocate",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "t4",
    quote: "Pet adoption should feel safer, more transparent, and more accessible for everyone.",
    author: "Liza Soberano",
    role: "Pet Enthusiast & Corgi Sitter",
    tag: "Pet Enthusiast",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "t5",
    quote: "Technology can help more animals receive proper care before it’s too late.",
    author: "Dr. Ryan Paulino",
    role: "Veterinarian, Companion Clinic",
    tag: "Veterinarian",
    avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "t6",
    quote: "Fostering stray animals rescued from flooding saved my mental health. We need to empower foster caravans across cities.",
    author: "Elena Soriano",
    role: "Furbaby Foster, Pasig City",
    tag: "Pet Enthusiast",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "t7",
    quote: "Our mobile vet teams are fully loaded to give free immunizations, but we suffer from a total lack of stray population datasets.",
    author: "Dr. Adrian Santos",
    role: "Mobile Caravan Lead",
    tag: "Veterinarian",
    avatarUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=120&q=80"
  }
];

export const statistics: StatItem[] = [
  {
    id: "s1",
    title: "Overcrowded Shelters",
    description: "Millions of animals remain homeless. Many shelters struggle with overcrowding, limited food resources, and a lack of standard digital support pipelines.",
    statValue: "Millions Homeless"
  },
  {
    id: "s2",
    title: "Primitive Lost Tracking",
    description: "Lost pets rely almost exclusively on scattered social media posts. Without consolidated tracking or smart facial templates, recovery chances fall drastically over time.",
    statValue: "18% Recovery Rate"
  },
  {
    id: "s3",
    title: "Communication Gaps",
    description: "Rescue squads face outdated coordination tools, causing critical delays in volunteer mobilization, medicine distribution, and rescue task dispatching.",
    statValue: "Hours Delayed"
  },
  {
    id: "s4",
    title: "Passionate Digital Citizens",
    description: "A fresh generation of advocates is eager to adopt, fund, and foster. Modern citizens want to contribute dynamically through swift, localized digital screens.",
    statValue: "85% Ready to Act"
  }
];

export const features: FeatureItem[] = [
  {
    id: "f1",
    title: "Pet Adoption Listings",
    description: "Help rescued and sheltered animals find safe, vetted, and loving homes. Simple and transparent digital applications.",
    iconName: "HeartHandshake",
    badge: "Popular"
  },
  {
    id: "f2",
    title: "Rescue Request System",
    description: "Send urgent, geolocated rescue requests to nearby trained volunteers and local veterinary networks.",
    iconName: "AlertTriangle",
    badge: "Live-saving"
  },
  {
    id: "f3",
    title: "Lost & Found Alerts",
    description: "Real-time, radius-based alerts for missing pets and found animal reports to mobilize neighborhood search parties.",
    iconName: "Search",
    badge: "Smart"
  },
  {
    id: "f4",
    title: "AI Pet Identification",
    description: "Instantly identify pet breeds (Aspin, Puspin, and more) and estimate age using Gemini-assisted image tools.",
    iconName: "Sparkles",
    badge: "Interactive AI"
  },
  {
    id: "f5",
    title: "Donation Drives",
    description: "Support vetted shelters and rescue groups with direct procurement of food, medicine, and survival essentials.",
    iconName: "Gift",
    badge: "Transparent"
  },
  {
    id: "f6",
    title: "Community Engagement",
    description: "Encourage volunteerism, direct advocacy, educational resources, and responsible pet ownership lessons.",
    iconName: "Users"
  },
  {
    id: "f7",
    title: "Abuse Reporting Systems",
    description: "Provide a safer, organized, and law-compliant reporting pipeline for animal welfare and cruelty concerns.",
    iconName: "ShieldAlert",
    badge: "Vetted"
  },
  {
    id: "f8",
    title: "Real-Time Notifications",
    description: "Coordinate flash emergency rescues faster through localized push notifications and priority indicators.",
    iconName: "BellRing"
  },
  {
    id: "f9",
    title: "Direct Secure Chat",
    description: "Enable fluent conversations between potential adopters, frontline rescuers, active veterinarians, and shelters.",
    iconName: "MessageCircle"
  }
];

export const benefitGroups: BenefitGroup[] = [
  {
    id: "b1",
    target: "Pet Adopters",
    description: "Discover pets looking for loving homes, complete step-by-step verified adoptions, and secure reliable health reports.",
    bulletPoints: ["Pre-vetted animal profiles", "Hassle-free digital screening", "Adoption tracking & advice diaries"]
  },
  {
    id: "b2",
    target: "Animal Shelters",
    description: "Streamline pet management, coordinate regional volunteers, list donation goals, and expand reach via smart directories.",
    bulletPoints: ["Automated pet inventory logs", "Direct shelter-to-foster messaging", "Integrated tracking for micro-donations"]
  },
  {
    id: "b3",
    target: "Veterinarians",
    description: "Connect with communities nearby, digitize care programs, offer advice, and participate in emergency advisory services.",
    bulletPoints: ["Vetted local community visibility", "Direct medical case collaboration", "Specialized rescue advice cards"]
  },
  {
    id: "b4",
    target: "Volunteers & Rescuers",
    description: "Monitor real-time nearby rescue alerts, organize rescue networks, share logs, and optimize medical transport routing.",
    bulletPoints: ["Direct geolocated SOS coordinates", "Staggered volunteer team coordination", "Urgent transport matching grids"]
  },
  {
    id: "b5",
    target: "Concerned Citizens",
    description: "Report domestic animal neglect, log wandering lost pets cleanly, coordinate food supply drives, and share advocacy content.",
    bulletPoints: ["Confidential abuse routing alerts", "Local community stray tracking logs", "Direct action checklists"]
  },
  {
    id: "b6",
    target: "NGOs & Organizations",
    description: "Monitor animal statistics nationwide, deploy macro educational content, run vaccination drives, and track metrics.",
    bulletPoints: ["Unified analytics charts dashboard", "Campaign targeting tools", "Vetted transparency badges"]
  }
];

export const logos: string[] = [
  "Philippine S.P.C.A.", "Manila Vets & Friends", "Metro Dog Guild", "PAWS-itive Earth", "UP Veterinary Society", "Kapitbahay Rescues Inc."
];

export const faqs: FaqItem[] = [
  {
    id: "q1",
    question: "Is iKalinga only for pet adoption?",
    answer: "No, iKalinga is a comprehensive animal welfare ecosystem. Besides adoption listings, it incorporates immediate rescue requests, a lost-and-found registry, verified transparent donation drives, AI-powered pet profiling, volunteer coordinates, and abuse incident reporting."
  },
  {
    id: "q2",
    question: "Will the app be free to use?",
    answer: "Yes. The core community features, listing stray pets for adoption, sending rescue alerts, and reporting lost animals will always remain fully accessible and free to empower the community to take prompt action."
  },
  {
    id: "q3",
    question: "Can shelters and organizations join?",
    answer: "Absolutely! We are designing dedicated management profiles specifically for registered Animal Shelters, NGOs, Veterinary Clinics, and Local Government Units to coordinate campaigns, match fosters, and trace donation receipts securely."
  },
  {
    id: "q4",
    question: "How does the AI feature work?",
    answer: "Using state-of-the-art vision models (like Google Gemini Flash), iKalinga allows rescuers and adopters to photograph an animal and instantly detect likely breed heritage (specifically identifying beloved local Aspins and Puspins) and analyze age indicators. This creates higher quality listings, encouraging faster adoptions!"
  },
  {
    id: "q5",
    question: "Can users report abuse or neglect cases?",
    answer: "Yes, iKalinga is constructing a highly confidential and structured cruelty reporting mechanism. We aim to help users compile valid photo evidence, location points, and timeline facts, routing them cleanly to animal-welfare attorneys and licensed NGOs."
  },
  {
    id: "q6",
    question: "Is iKalinga available already?",
    answer: "We are currently in active MVP development. We want to recruit initial pilot volunteers, progressive veterinarians, animal shelters, and NGOs to test our initial modules. Connect with us in our 'Join the Initiative' forms to secure early access!"
  }
];

export const mockRescueAlerts: RescueAlert[] = [
  {
    id: "ra_1",
    status: "Urgent",
    petType: "Dog",
    location: "Diliman, Quezon City",
    timeAgo: "12 mins ago",
    description: "Injured pregnant Aspin dog spotted near the street. Needs urgent clinical transfer.",
    coordinates: { x: 38, y: 41 }
  },
  {
    id: "ra_2",
    status: "Coordinating",
    petType: "Cat",
    location: "BGC, Taguig",
    timeAgo: "45 mins ago",
    description: "Timid stray ginger cat stuck high inside a commercial rain drainage grate.",
    coordinates: { x: 55, y: 62 }
  },
  {
    id: "ra_3",
    status: "Rescued",
    petType: "Puppis",
    location: "E. Rodriguez, Quezon City",
    timeAgo: "2 hours ago",
    description: "Found litter of three abandoned newborn Puspin kittens in the wet storm alley.",
    coordinates: { x: 44, y: 50 }
  },
  {
    id: "ra_4",
    status: "Urgent",
    petType: "Other",
    location: "Katipunan, Quezon City",
    timeAgo: "3 hours ago",
    description: "Severely dehydrated young white rabbit escaped into a residential back garden.",
    coordinates: { x: 48, y: 35 }
  }
];

export const samplePetsForAi = [
  {
    id: "sp1",
    name: "Muning",
    type: "Puspin Stray",
    url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80",
    description: "Playful local calico found in a market stall."
  },
  {
    id: "sp2",
    name: "Tagpi",
    type: "Aspin Guard",
    url: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80",
    description: "Alert native short-coat spotted guarding street blocks."
  },
  {
    id: "sp3",
    name: "Chacha",
    type: "Mixed Fluff Cat",
    url: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=400&q=80",
    description: "Fluffy white native cross cat looking for shelter food."
  },
  {
    id: "sp4",
    name: "Bantay",
    type: "Black Aspin",
    url: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=400&q=80",
    description: "Healthy active black-and-tan native dog."
  }
];
