import {
  Activity,
  Ambulance,
  Apple,
  Baby,
  Beef,
  Bike,
  Bone,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Building2,
  Cake,
  Calculator,
  CalendarClock,
  Camera,
  Car,
  Coffee,
  Cpu,
  Dog,
  Egg,
  Eye,
  Fish,
  Flame,
  Footprints,
  Gamepad2,
  Headphones,
  Heart,
  HeartPulse,
  Home,
  Key,
  Keyboard,
  Landmark,
  Laptop,
  Leaf,
  Microscope,
  Monitor,
  Newspaper,
  PartyPopper,
  Pill,
  Pizza,
  Printer,
  Scissors,
  Server,
  Shield,
  Shirt,
  ShoppingBag,
  ShoppingBasket,
  Smartphone,
  Soup,
  Speaker,
  Stethoscope,
  Store,
  Syringe,
  Truck,
  Tv,
  UtensilsCrossed,
  Watch,
  Wifi,
  Wrench,
  type LucideProps,
} from "lucide-react";
import { getCategory, type App, type Category, type CategoryKey, type Template } from "@/lib/catalog";
import type { GroupIconName } from "@/lib/taxonomy";

const CATEGORY_ICONS: Record<Category["icon"], React.ComponentType<LucideProps>> = {
  Stethoscope,
  Soup,
  Pizza,
  Apple,
  Footprints,
  Smartphone,
  Laptop,
  Cpu,
  Leaf,
  Building2,
  Beef,
  Gamepad2,
  ShoppingBasket,
  UtensilsCrossed,
  Wrench,
  Scissors,
  Shirt,
  BriefcaseBusiness,
  Newspaper,
  Store,
};

const GROUP_ICONS: Record<GroupIconName, React.ComponentType<LucideProps>> = {
  Cpu,
  UtensilsCrossed,
  HeartPulse,
  Building2,
  ShoppingBag,
};

const APP_ICONS: Record<App["icon"], React.ComponentType<LucideProps>> = {
  PartyPopper,
  CalendarClock,
  Calculator,
};

/**
 * Concrete hex gradients per category so icon tiles always render with crisp
 * contrast in every browser and both light & dark modes.
 */
export const CATEGORY_GRADIENTS: Record<CategoryKey, [string, string]> = {
  medical: ["#14b8a6", "#0284c7"],
  gaming: ["#8b5cf6", "#4f46e5"],
  tech: ["#0ea5e9", "#2563eb"],
  mobile: ["#06b6d4", "#0284c7"],
  computer: ["#3b82f6", "#1d4ed8"],
  supermarket: ["#22c55e", "#15803d"],
  greengrocer: ["#84cc16", "#16a34a"],
  ash: ["#f59e0b", "#d97706"],
  fastfood: ["#f97316", "#dc2626"],
  restaurant: ["#ea580c", "#b91c1c"],
  protein: ["#ef4444", "#991b1b"],
  herbal: ["#10b981", "#047857"],
  mechanic: ["#475569", "#1e293b"],
  salon: ["#ec4899", "#be185d"],
  fashion: ["#a855f7", "#6d28d9"],
  shoes: ["#d97706", "#92400e"],
  services: ["#2563eb", "#1e40af"],
  news: ["#e11d48", "#9f1239"],
  store: ["#0284c7", "#0369a1"],
  realestate: ["#0ea5e9", "#1e3a8a"],
};

const TEMPLATE_KEYWORD_ICONS: [RegExp, React.ComponentType<LucideProps>][] = [
  [/pharmacy|pill/i, Pill],
  [/lab|diagnostic/i, Microscope],
  [/optics|eyewear|ophthalmology/i, Eye],
  [/cardio|heart/i, Heart],
  [/pediatric|baby|kids/i, Baby],
  [/psych/i, Brain],
  [/vet|pet/i, Dog],
  [/ambulance/i, Ambulance],
  [/orthoped/i, Bone],
  [/cosmetic|syringe|dialysis/i, Syringe],
  [/hospital|clinic|care|rehab|physio|radio|fertility/i, Activity],
  [/monitor/i, Monitor],
  [/keyboard|mouse/i, Keyboard],
  [/server|hosting/i, Server],
  [/printer/i, Printer],
  [/network|wifi/i, Wifi],
  [/audio|headphone/i, Headphones],
  [/speaker/i, Speaker],
  [/camera/i, Camera],
  [/watch/i, Watch],
  [/stream|video|podcast|tv|vr/i, Tv],
  [/motorcycle|bike/i, Bike],
  [/truck/i, Truck],
  [/car|wash|roadside|body|wheel|ac-service|glass/i, Car],
  [/cafe|coffee|breakfast/i, Coffee],
  [/fish|seafood/i, Fish],
  [/egg/i, Egg],
  [/bakery|cake/i, Cake],
  [/kebab|burger|flame|fried/i, Flame],
  [/book/i, BookOpen],
  [/villa|home|apartment|holiday/i, Home],
  [/rent|key/i, Key],
  [/mortgage|loan|commercial/i, Landmark],
  [/security/i, Shield],
];

export function GroupIcon({ name, ...props }: { name: GroupIconName } & LucideProps) {
  const Icon = GROUP_ICONS[name];
  return <Icon aria-hidden="true" {...props} />;
}

export function CategoryIcon({ name, ...props }: { name: Category["icon"] } & LucideProps) {
  const Icon = CATEGORY_ICONS[name];
  return <Icon aria-hidden="true" {...props} />;
}

export function AppIcon({ name, ...props }: { name: App["icon"] } & LucideProps) {
  const Icon = APP_ICONS[name];
  return <Icon aria-hidden="true" {...props} />;
}

/** Dedicated icon per individual template (keyword-matched, falling back to its category icon). */
export function TemplateIcon({ tpl, ...props }: { tpl: Template } & Omit<LucideProps, "name">) {
  for (const [re, Icon] of TEMPLATE_KEYWORD_ICONS) {
    if (re.test(tpl.slug)) {
      return <Icon aria-hidden="true" {...props} />;
    }
  }
  const cat = getCategory(tpl.category);
  if (!cat) return <Store aria-hidden="true" {...props} />;
  return <CategoryIcon {...props} name={cat.icon} />;
}
