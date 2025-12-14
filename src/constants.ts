import { LayoutTemplate, Globe, Menu, Sparkles, Images, MessageSquare, Clock, Workflow, Users, Columns, ListOrdered, FileText, TrendingUp, Lightbulb, Quote, Megaphone, Mail, DollarSign, HelpCircle, BarChart, Gem } from 'lucide-react';
import { LandingPageConfig } from './types';

export const AVAILABLE_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'ua', label: 'Ukrainian' },
  { code: 'ru', label: 'Russian' },
];

export const AVAILABLE_FONTS = [
  'Inter', 'Playfair Display', 'Space Mono', 'Open Sans', 'Montserrat', 'Lato', 'Roboto', 'Oswald', 'Poppins', 'Raleway', 'Merriweather', 'Nunito', 'Rubik'
];

export const AI_AVAILABLE_BLOCKS = [
    { id: 'hero', label: 'Hero Section' },
    { id: 'features', label: 'Features' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'faq', label: 'FAQ' },
    { id: 'stats', label: 'Stats' },
    { id: 'logos', label: 'Logos' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'team', label: 'Team' },
    { id: 'process', label: 'Process' },
    { id: 'contactForm', label: 'Contact Form' },
];

export const THEME_PRESETS: Record<string, Partial<LandingPageConfig>> = {
  light: { backgroundColor: '#ffffff', surfaceColor: '#f3f4f6', primaryColor: '#2563eb', secondaryColor: '#4f46e5', buttonTextColor: '#ffffff' },
  dark: { backgroundColor: '#111827', surfaceColor: '#1f2937', primaryColor: '#3b82f6', secondaryColor: '#6366f1', buttonTextColor: '#ffffff' },
  retro: { backgroundColor: '#fef3c7', surfaceColor: '#fde68a', primaryColor: '#d97706', secondaryColor: '#92400e', buttonTextColor: '#ffffff' },
  cyberpunk: { backgroundColor: '#09090b', surfaceColor: '#18181b', primaryColor: '#f472b6', secondaryColor: '#22d3ee', buttonTextColor: '#000000' },
};

// Helper for Icons
export const getSectionIcon = (id: string, type?: string) => {
  if (id === 'global') return LayoutTemplate;
  if (id === 'navbar') return Globe;
  if (id === 'footer') return Menu;
  if (type === 'features') return Sparkles;
  if (type === 'gallery') return Images;
  if (type === 'testimonials') return MessageSquare;
  if (type === 'pricing') return DollarSign;
  if (type === 'faq') return HelpCircle;
  if (type === 'stats') return BarChart;
  if (type === 'logos') return Gem;
  if (type === 'cta') return Megaphone;
  if (type === 'contactForm') return Mail;
  return LayoutTemplate;
};

// Basic Data to prevent empty blocks
export const PREFILLED_DATA: Record<string, any> = {
  features: { title: "Features", description: "Our key benefits", items: [{ title: "Fast", description: "Lightning speed", icon: "Zap" }] },
  pricing: { title: "Pricing", description: "Simple plans", items: [{ title: "Basic", price: "$9", features: "Feature 1, Feature 2" }] },
  faq: { title: "FAQ", description: "Common questions", items: [{ question: "How does it work?", answer: "It's magic." }] },
  stats: { title: "Stats", items: [{ label: "Users", value: "10k+" }] },
  logos: { title: "Trusted By", items: [{ name: "Company 1", url: "https://via.placeholder.com/100" }] },
};