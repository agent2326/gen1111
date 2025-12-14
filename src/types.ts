
export type Theme = 'light' | 'dark' | 'sepia' | 'high-contrast-light' | 'high-contrast-dark' | 'midnight' | 'ocean' | 'forest' | 'wine' | 'cyberpunk' | 'luxury' | 'retro' | 'lavender' | 'sunset' | 'dracula' | 'nord' | 'coffee' | 'navy' | 'hacker' | 'dim';

export type BorderRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

export interface StyleContext {
  theme: string;
  primaryColor: string;
  secondaryColor: string;
  fontHeading: string;
  fontBody: string;
  borderRadius: string;
}

export interface TypographySettings {
    fontFamily?: string;
    fontWeight?: string;
    fontSize?: string;
    lineHeight?: string;
    letterSpacing?: string;
    textTransform?: 'uppercase' | 'lowercase' | 'capitalize' | 'none';
    color?: string;
}

export interface DesignConfig {
    animation?: 'fade' | 'slide-up' | 'zoom-in' | 'reveal' | 'none' | 'slide-left' | 'slide-right';
    animationDuration?: 'fast' | 'normal' | 'slow' | 'extra-slow';
    buttonStyle?: 'rounded' | 'pill' | 'square' | 'outline' | 'magnetic' | 'neumorphic' | '3d' | 'glow';
    cardStyle?: 'flat' | 'hover-lift' | 'glass' | 'tilt' | 'border' | 'neumorphic' | 'float' | 'glow-border' | 'pressed' | 'skeuomorphic' | 'shadow-stack' | 'outline-offset' | 'gradient-border';
}

export interface BaseSectionConfig {
    show?: boolean;
    title?: string;
    subtitle?: string;
    description?: string;
    backgroundColor?: string;
    backgroundType?: 'solid' | 'gradient';
    gradientStart?: string;
    gradientEnd?: string;
    backgroundImage?: string;
    textColor?: string;
    enableParallax?: boolean;
    enableGrayscale?: boolean;
    enableSepia?: boolean;
    enableBorder?: boolean;
    enableHoverEffect?: boolean;
    headingTypography?: TypographySettings;
    bodyTypography?: TypographySettings;
    animation?: string;
    cardStyle?: string;
    padding?: string;
}

export interface NavbarConfig {
    show: boolean;
    logoText: string;
    logoImage?: string;
    links: Array<{ label: string; href: string }>;
    showLanguageSwitcher?: boolean;
    showThemeToggle?: boolean;
    hideThemeToggle?: boolean;
    hideLangToggle?: boolean;
    supportedLanguages?: string[];
    position?: 'fixed' | 'absolute' | 'relative';
    backgroundColor?: string;
    buttonText?: string;
    buttonLink?: string;
    ctaText?: string;
    ctaLink?: string;
    showButton?: boolean;
    headingTypography?: TypographySettings;
    bodyTypography?: TypographySettings;
}

export interface HeroConfig extends BaseSectionConfig {
    ctaText?: string;
    ctaLink?: string;
    showButton?: boolean;
    image?: string;
    imageSize?: 'small' | 'medium' | 'large' | 'full';
    imageAspectRatio?: 'auto' | 'video' | 'square' | 'portrait' | 'circle';
    imageEffect?: 'none' | 'shadow' | 'hard-shadow' | 'neon' | 'glass';
    imageBorder?: boolean;
    imagePosition?: 'left' | 'right' | 'bottom';
    buttonText?: string;
    buttonLink?: string;
}

export interface PersonalHeroConfig extends BaseSectionConfig {
    name?: string;
    role?: string;
    bio?: string;
    image?: string;
    imageStyle?: 'circle' | 'rounded' | 'square';
    primaryCtaText?: string;
    primaryCtaLink?: string;
    secondaryCtaText?: string;
    secondaryCtaLink?: string;
}

export interface FeatureItem {
    title: string;
    description: string;
    icon?: string;
}

export interface FeaturesConfig extends BaseSectionConfig {
    items: FeatureItem[];
}

export interface GalleryItem {
    url: string;
    title?: string;
    subtitle?: string;
    link?: string;
    showPlayButton?: boolean;
}

export interface GalleryConfig extends BaseSectionConfig {
    items: GalleryItem[];
    layout?: 'slider' | 'grid' | 'masonry' | 'carousel' | 'reel' | 'collage' | 'polaroid' | 'spotlight' | 'filmstrip' | 'stack';
    transition?: 'slide' | 'fade' | 'zoom' | 'blur' | 'flip' | 'bounce' | 'ken-burns' | 'grayscale';
    enableLightbox?: boolean;
}

export interface TestimonialItem {
    name: string;
    role: string;
    content: string;
    avatar?: string;
}

export interface TestimonialsConfig extends BaseSectionConfig {
    items: TestimonialItem[];
}

export interface CTAConfig extends BaseSectionConfig {
    buttonText?: string;
    buttonLink?: string;
    ctaText?: string;
    ctaLink?: string;
    buttonColor?: string;
    buttonTextColor?: string;
}

export interface ContactFormConfig extends BaseSectionConfig {
    buttonText?: string;
    successMessage?: string;
    namePlaceholder?: string;
    emailPlaceholder?: string;
    messagePlaceholder?: string;
}

export interface FooterConfig extends BaseSectionConfig {
    companyName: string;
    copyright: string;
    links: Array<{ label: string; href: string }>;
}

export interface TimelineItem {
    title: string;
    date: string;
    description: string;
    icon?: string;
}

export interface TimelineConfig extends BaseSectionConfig {
    items: TimelineItem[];
}

export interface TeamItem {
    name: string;
    role: string;
    bio: string;
    avatar: string;
}

export interface TeamConfig extends BaseSectionConfig {
    items: TeamItem[];
}

export interface ProcessItem {
    title: string;
    description: string;
    icon?: string;
}

export interface ProcessConfig extends BaseSectionConfig {
    items: ProcessItem[];
}

export interface StepItem {
    title: string;
    description: string;
}

export interface StepsConfig extends BaseSectionConfig {
    items: StepItem[];
}

export interface TwoColumnInfoConfig extends BaseSectionConfig {
    content?: string;
    image?: string;
    imagePosition?: 'left' | 'right';
    buttonText?: string;
    buttonLink?: string;
    showButton?: boolean;
}

export interface ManifestoItem {
    text: string;
    highlight?: boolean;
}

export interface ManifestoConfig extends BaseSectionConfig {
    items: ManifestoItem[];
}

export interface ValueItem {
    text: string;
    icon?: string;
}

export interface ValuePropositionConfig extends BaseSectionConfig {
    items: ValueItem[];
}

export interface PhilosophyItem {
    title: string;
    content: string;
    icon?: string;
    backgroundColor?: string;
    titleColor?: string;
    textColor?: string;
    titleFontSize?: string;
}

export interface PhilosophyConfig extends BaseSectionConfig {
    items: PhilosophyItem[];
}

export interface PullQuoteItem {
    quote: string;
    author: string;
    role?: string;
    image?: string;
}

export interface PullQuotesConfig extends BaseSectionConfig {
    items: PullQuoteItem[];
}

export interface ContentBlock extends BaseSectionConfig {
    id: string;
    type: string;
    items?: any[];
    content?: string;
    image?: string;
    [key: string]: any;
}

export interface LandingPageConfig {
    theme: Theme;
    primaryColor: string;
    secondaryColor: string;
    buttonTextColor: string;
    backgroundColor: string;
    backgroundType?: string;
    gradientStart?: string;
    gradientEnd?: string;
    surfaceColor: string;
    fontHeading: string;
    fontBody: string;
    borderRadius: BorderRadius;
    enableAnimations: boolean;
    design: DesignConfig;
    sectionOrder: string[];
    navbar: NavbarConfig;
    hero: HeroConfig;
    personalHero: PersonalHeroConfig;
    features: FeaturesConfig;
    gallery: GalleryConfig;
    testimonials: TestimonialsConfig;
    cta: CTAConfig;
    contactForm: ContactFormConfig;
    footer: FooterConfig;
    timeline: TimelineConfig;
    team: TeamConfig;
    twoColumnInfo: TwoColumnInfoConfig;
    steps: StepsConfig;
    process: ProcessConfig;
    manifesto: ManifestoConfig;
    valueProposition: ValuePropositionConfig;
    philosophy: PhilosophyConfig;
    pullQuotes: PullQuotesConfig;
    contentBlocks: ContentBlock[];
}

export const DEFAULT_CONFIG: LandingPageConfig = {
    theme: 'light',
    primaryColor: '#2563eb',
    secondaryColor: '#4f46e5',
    buttonTextColor: '#ffffff',
    backgroundColor: '#ffffff',
    backgroundType: 'solid',
    gradientStart: '#ffffff',
    gradientEnd: '#f3f4f6',
    surfaceColor: '#f3f4f6',
    fontHeading: 'Inter',
    fontBody: 'Inter',
    borderRadius: 'lg',
    enableAnimations: true,
    design: {
        animation: 'slide-up',
        animationDuration: 'normal',
        buttonStyle: 'rounded',
        cardStyle: 'flat'
    },
    sectionOrder: ['navbar', 'hero', 'features', 'gallery', 'testimonials', 'cta', 'contactForm', 'footer'],
    navbar: {
        show: true,
        logoText: "LandingGen",
        links: [
            { label: "Features", href: "#features" },
            { label: "Gallery", href: "#gallery" },
            { label: "Testimonials", href: "#testimonials" }
        ],
        showLanguageSwitcher: true,
        showThemeToggle: true,
        supportedLanguages: ['en', 'ua', 'ru'],
        position: 'fixed'
    },
    hero: {
        show: true,
        title: "Build Faster with AI",
        subtitle: "Generate high-converting landing pages in seconds using the power of Gemini.",
        ctaText: "Get Started Free",
        ctaLink: "#",
        showButton: true,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
        imageSize: 'large',
        imageAspectRatio: 'auto',
        imageEffect: 'shadow',
        imageBorder: false,
        imagePosition: 'right'
    },
    personalHero: {
        show: false,
        name: "Alex Morgan",
        role: "Product Designer",
        bio: "I craft minimal and functional interfaces for the modern web.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
        imageStyle: "circle",
        primaryCtaText: "View Portfolio",
        primaryCtaLink: "#portfolio",
        secondaryCtaText: "Contact Me",
        secondaryCtaLink: "#contact"
    },
    features: {
        show: true,
        title: "Why Choose Us",
        subtitle: "Everything you need to build your website.",
        items: [
            { title: "Fast Performance", description: "Optimized for speed and efficiency.", icon: "Zap" },
            { title: "Secure", description: "Built with security in mind.", icon: "Shield" },
            { title: "Responsive", description: "Looks great on all devices.", icon: "Smartphone" }
        ]
    },
    gallery: {
        show: true,
        title: "Our Work",
        subtitle: "A glimpse into our recent projects.",
        items: [
            { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80", title: "Office Space" },
            { url: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80", title: "Team Meeting" },
            { url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80", title: "Collaboration" }
        ]
    },
    testimonials: {
        show: true,
        title: "What Clients Say",
        items: [
            { name: "John Doe", role: "CEO", content: "Amazing service! Highly recommended.", avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
            { name: "Jane Smith", role: "Designer", content: "The best tool I've used.", avatar: "https://randomuser.me/api/portraits/women/44.jpg" }
        ]
    },
    cta: {
        show: true,
        title: "Ready to Start?",
        description: "Join thousands of satisfied users today.",
        buttonText: "Sign Up Now",
        buttonLink: "#signup"
    },
    contactForm: {
        show: true,
        title: "Contact Us",
        subtitle: "We'd love to hear from you.",
        buttonText: "Send Message",
        successMessage: "Thank you! We'll get back to you soon.",
        namePlaceholder: "Your Name",
        emailPlaceholder: "Your Email",
        messagePlaceholder: "Your Message"
    },
    footer: {
        show: true,
        companyName: "LandingGen",
        copyright: "© 2024 LandingGen. All rights reserved.",
        links: [
            { label: "Privacy Policy", href: "#" },
            { label: "Terms of Service", href: "#" }
        ]
    },
    timeline: { show: false, title: "Our Journey", subtitle: "Milestones", items: [] },
    team: { show: false, title: "Meet the Team", subtitle: "Our Experts", items: [] },
    twoColumnInfo: { show: false, title: "About Us", subtitle: "Our Mission", description: "Details about our mission.", image: "", imagePosition: 'right' },
    steps: { show: false, title: "How It Works", subtitle: "Simple Steps", items: [] },
    process: { show: false, title: "Our Process", subtitle: "Workflow", items: [] },
    manifesto: { show: false, items: [] },
    valueProposition: { show: false, title: "Value Prop", description: "Why us?", items: [] },
    philosophy: { show: false, title: "Our Philosophy", description: "Core values", items: [] },
    pullQuotes: { show: false, items: [] },
    contentBlocks: []
};
