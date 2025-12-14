import { LandingPageConfig } from '../types';

export const generateCss = (config: LandingPageConfig): string => {
  return `:root { --primary: ${config.primaryColor}; --bg: ${config.backgroundColor}; } body { font-family: ${config.fontBody}; background: var(--bg); }`;
};

export const generateJs = (): string => "console.log('Site Loaded');";

export const generateHtml = (config: LandingPageConfig, isExport: boolean, lang: string = 'en'): string => {
  return `<!DOCTYPE html><html lang="${lang}"><head><title>${config.navbar.logoText}</title><link rel="stylesheet" href="css/style.css"></head><body><div id="root"><h1>${config.hero.title}</h1></div><script src="js/script.js"></script></body></html>`;
};

export const generateWordPressTheme = (config: LandingPageConfig, html: string) => {
  return { "style.css": "/* Theme Name: AI Generated */", "index.php": html };
};