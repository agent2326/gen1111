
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

const Stats: React.FC<Props> = ({ 
    id, data, theme, fontHeading, fontBody, primaryColor, borderRadius, enableAnimations, 
    design = { animation: 'slide-up', animationDuration: 'normal' }, 
    onSelect 
}) => {
  if (!data.show) return null;

  const isDark = theme === 'dark' || theme === 'midnight' || theme === 'high-contrast-dark';
  const defaultBg = isDark ? '#111827' : '#f3f4f6';
  const defaultText = isDark ? '#ffffff' : '#111827';

  const bgStyle = data.backgroundImage 
    ? { backgroundImage: `url(${data.backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } 
    : { backgroundColor: data.backgroundColor || defaultBg };

  const headingStyle = getTypographyStyle(data.headingTypography, fontHeading);
  const bodyStyle = getTypographyStyle(data.bodyTypography, fontBody);

  return (
    <section 
      id={id}
      onClick={(e) => { e.stopPropagation(); onSelect?.(); }}
      className={`py-24 px-6 relative cursor-pointer group`}
      style={{ ...bgStyle, color: data.textColor || defaultText }}
    >
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500/20 pointer-events-none transition-colors z-20"></div>
      
      {data.backgroundImage && (
          <div className={`absolute inset-0 ${isDark ? 'bg-black/70' : 'bg-white/80'}`}></div>
       )}

      <div className="max-w-7xl mx-auto relative z-10">
        {data.title && (
            <Reveal enabled={enableAnimations} className="text-center mb-16">
                <h2 className="text-2xl font-bold opacity-80 uppercase tracking-widest" style={headingStyle}>{data.title}</h2>
            </Reveal>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-gray-800">
          {data.items?.map((item: any, idx: number) => {
             // Support both old 'title/subtitle' and new 'value/label' keys
             const value = item.value || item.title;
             const label = item.label || item.subtitle;

             return (
                <Reveal key={idx} enabled={enableAnimations} delay={idx * 100} className="text-center pt-8 md:pt-0">
                  <div 
                    className="text-5xl md:text-6xl font-extrabold mb-3 tracking-tight"
                    style={{ ...headingStyle, color: primaryColor }}
                  >
                    {value}
                  </div>
                  <div 
                    className="text-sm md:text-base font-medium opacity-70 uppercase tracking-wider"
                    style={bodyStyle}
                  >
                    {label}
                  </div>
                </Reveal>
             );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
