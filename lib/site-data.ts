import {
  AirVent,
  BadgeCheck,
  Dumbbell,
  Flame,
  HeartPulse,
  MonitorUp,
  PersonStanding,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Wifi
} from "lucide-react";

export const business = {
  name: "Burning Ray-Gym & Wellness",
  shortName: "Burning Ray",
  category: "Premium Gym, Fitness Center & Wellness Studio",
  address: "50, Main, AC Rd, near Indraprastha More, Berhampore, West Bengal 742103",
  phones: ["+91 7602543422", "+91 9474318925"],
  instagram: "burnin_ray",
  whatsapp: "917602543422",
  mapsQuery:
    "Burning Ray-Gym & Wellness, 50 Main AC Rd near Indraprastha More Berhampore West Bengal 742103",
  hours: [
    { day: "Monday to Saturday", times: ["6:00 AM - 11:00 AM", "4:00 PM - 10:30 PM"] },
    { day: "Sunday", times: ["Closed"] }
  ]
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/membership", label: "Membership" },
  { href: "/trainers", label: "Trainers" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/booking", label: "Booking" },
  { href: "/contact", label: "Contact" }
];

export const stats = [
  { value: "1200+", label: "Members Trained" },
  { value: "9+", label: "Training Zones" },
  { value: "4.8", label: "Community Rating" },
  { value: "6 Days", label: "Weekly Coaching" }
];

export const features = [
  { icon: Dumbbell, title: "Premium Weightlifting Machines", text: "Strength machines selected for serious progression." },
  { icon: HeartPulse, title: "Cardio Equipment", text: "Conditioning setups for stamina, fat loss and heart health." },
  { icon: Trophy, title: "Powerlifting Zone", text: "Focused space for heavy compound lifts and discipline." },
  { icon: BadgeCheck, title: "Certified Personal Trainers", text: "Coaching that corrects technique and keeps you accountable." },
  { icon: Flame, title: "Weight Loss Programs", text: "Practical routines for sustainable transformation." },
  { icon: Sparkles, title: "Lifestyle Transformation", text: "Training, habits and confidence built together." },
  { icon: Users, title: "Spacious Workout Floor", text: "Room to train without losing momentum." },
  { icon: AirVent, title: "Air-Conditioned Environment", text: "Comfortable sessions through every season." },
  { icon: Wifi, title: "Free Wi-Fi", text: "Stay connected while your playlist carries the set." }
];

export const plans = [
  {
    name: "Monthly Plan",
    price: "₹1000+",
    period: "per month",
    highlight: "Flexible start",
    features: ["Gym floor access", "Basic assessment", "General workout guidance", "AC workout environment"]
  },
  {
    name: "Quarterly Plan",
    price: "Front desk",
    period: "3 months",
    highlight: "Popular",
    features: ["Lower monthly value", "Progress check-ins", "Program refinement", "Priority consultation slot"]
  },
  {
    name: "Half-Yearly Plan",
    price: "Front desk",
    period: "6 months",
    highlight: "Transformation focused",
    features: ["Long-term consistency", "Goal tracking", "Trainer-led roadmap", "Discounted package pricing"]
  },
  {
    name: "Annual Plan",
    price: "Best value",
    period: "12 months",
    highlight: "Commitment tier",
    features: ["Maximum savings", "Transformation planning", "Community priority", "Lifestyle coaching support"]
  }
];

export const trainers = [
  {
    name: "Arindam Roy",
    expertise: "Strength & Hypertrophy Coach",
    certifications: "Certified Fitness Trainer, CPR Prepared",
    experience: "8+ years",
    specialization: "Muscle gain, form correction, progressive overload",
    image: "/images/weights-zone.png"
  },
  {
    name: "Priyanka Das",
    expertise: "Weight Loss & Wellness Coach",
    certifications: "Nutrition Basics, Functional Fitness",
    experience: "6+ years",
    specialization: "Fat loss, habit coaching, women-focused training",
    image: "/images/transformation.png"
  },
  {
    name: "Sayan Mitra",
    expertise: "Powerlifting & Athletic Conditioning",
    certifications: "Strength Training Specialist",
    experience: "7+ years",
    specialization: "Squat, bench, deadlift, mobility and conditioning",
    image: "/images/studio-floor.png"
  }
];

export const galleryItems = [
  {
    title: "Premium Machine Zone",
    category: "Equipment",
    type: "image",
    src: "/gallery/machine.jpg",
    caption: "Strength machines and a focused floor for serious daily training."
  },
  {
    title: "Training Session",
    category: "Workout",
    type: "image",
    src: "/gallery/training.jpg",
    caption: "Hands-on coaching energy from the Burning Ray training floor."
  },
  {
    title: "Studio View",
    category: "Studio",
    type: "image",
    src: "/gallery/view.jpg",
    caption: "A compact, practical look at the gym environment in Berhampore."
  },
  {
    title: "Burning Ray Owner",
    category: "Team",
    type: "image",
    src: "/gallery/owner.jpg",
    caption: "The people and leadership behind the gym community."
  },
  {
    title: "Brand Identity",
    category: "Studio",
    type: "image",
    src: "/gallery/logo.jpg",
    caption: "Burning Ray-Gym & Wellness brand presence."
  },
  {
    title: "Gym Celebration",
    category: "Community",
    type: "image",
    src: "/gallery/cake.jpg",
    caption: "Community moments from the Burning Ray family."
  },
  {
    title: "Instagram Reels",
    category: "Instagram",
    type: "instagram",
    instagramUrl: "https://www.instagram.com/burnin_ray/",
    caption: "Add public post URLs in Sanity to embed real reels and clips."
  }
];

export const reviews = [
  {
    name: "Rahul S.",
    rating: 5,
    text: "Clean gym, serious equipment and trainers who actually watch your form. Great place for consistent progress."
  },
  {
    name: "Mousumi D.",
    rating: 5,
    text: "The coaching helped me build confidence and a routine I could maintain. Friendly but disciplined environment."
  },
  {
    name: "Anik P.",
    rating: 4,
    text: "Premium feel for Berhampore, good machines and a strong evening training crowd."
  }
];

export const transformationSteps = [
  { icon: ShieldCheck, title: "Assess", text: "Understand your current fitness, schedule and goal." },
  { icon: MonitorUp, title: "Program", text: "Build a plan for strength, fat loss or wellness." },
  { icon: PersonStanding, title: "Coach", text: "Train with attention to form and recovery." },
  { icon: Flame, title: "Evolve", text: "Track progress and raise the standard every month." }
];
