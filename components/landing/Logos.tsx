
import React from 'react';
import { DesignConfig, TypographySettings } from '../../types';
import Reveal from './Reveal';

interface Props {
  id?: string;
  data: any;
  theme: string;
  fontHeading: string;
  fontBody: string;
  primaryColor: string;
  borderRadius: string;
  enableAnimations: boolean;
  design?: DesignConfig;
  onSelect?: () => void;
}

const getTypographyStyle = (settings?: TypographySettings, defaultFont?: string) => ({
    fontFamily: settings?.fontFamily || defaultFont,
    fontWeight: settings?.fontWeight,
    fontSize: settings?.fontSize ? `${settings.fontSize}px` : undefined,
    lineHeight: settings?.lineHeight,
    letterSpacing: settings?.letterSpacing ? `${settings.letterSpacing}em` : undefined,
    textTransform: settings?.textTransform,
    color: settings?.color
});

const Logos: React.FC<Props> = ({ 
    id, data, theme, fontHeading, fontBody, primaryColor, borderRadius, enableAnimations, 
    design = { animation: 'slide-up', animationDuration: 'normal' }, 
    onSelect 
}) => {
  if (!data.show) return null;

  const isDark = theme === 'dark' || theme === 'midnight' || theme === 'high-contrast-dark';
  const defaultBg = isDark ? '#1f2937' : '#ffffff';
  const defaultText = isDark ? '#ffffff' : '#111827';

  const bgStyle = data.backgroundImage 
    ? { backgroundImage: `url(${data.backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } 
    : { backgroundColor: data.backgroundColor || defaultBg };

  const headingStyle = getTypographyStyle(data.headingTypography, fontHeading);

  return (
    <section 
      id={id}
      onClick={(e) => { e.stopPropagation(); onSelect?.(); }}
      className={`py-16 px-6 relative cursor-pointer group`}
      style={{ ...bgStyle, color: data.textColor || defaultText }}
    >
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/20 pointer-events-none transition-colors z-20"></div>

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        {data.title && (
            <Reveal enabled={enableAnimations} className="mb-10">
                <p className="text-sm font-bold uppercase tracking-widest opacity-60" style={headingStyle}>
                    {data.title}
                </p>
            </Reveal>
        )}

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {data.items?.map((item: any, idx: number) => {
             // Support new 'name/url' and fallback to 'title/image'
             const name = item.name || item.title;
             const imageUrl = item.url || item.image;

             return (
                <Reveal key={idx} enabled={enableAnimations} delay={idx * 50}>
                    {imageUrl ? (
                        <img 
                            src={imageUrl} 
                            alt={name || `Partner ${idx}`} 
                            className="h-8 md:h-12 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100 hover:scale-110"
                            style={{ maxWidth: '160px', filter: isDark ? 'brightness(0) invert(1) grayscale(100%)' : 'grayscale(100%)' }}
                        />
                    ) : (
                        <span 
                            className="text-xl font-bold grayscale hover:grayscale-0 transition-all duration-300 opacity-50 hover:opacity-100" 
                            style={{ fontFamily: fontHeading }}
                        >
                            {name || 'LOGO'}
                        </span>
                    )}
                </Reveal>
             );
          })}
        </div>
      </div>
    </section>
  );
};

export default Logos;
