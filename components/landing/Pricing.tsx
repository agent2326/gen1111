
import React from 'react';
import { DesignConfig, TypographySettings } from '../../types';
import Reveal from './Reveal';
import { Check } from 'lucide-react';
import { MagneticButton, TiltCard } from './Effects';

interface Props {
  id?: string;
  data: any; // Generic data for flexibility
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

const Pricing: React.FC<Props> = ({ 
    id, data, theme, fontHeading, fontBody, primaryColor, borderRadius, enableAnimations, 
    design = { animation: 'slide-up', animationDuration: 'normal', buttonStyle: 'rounded', cardStyle: 'flat' }, 
    onSelect 
}) => {
  if (!data.show) return null;

  const isHighContrast = theme.includes('high-contrast');
  const isDark = theme === 'dark' || theme === 'midnight' || theme === 'high-contrast-dark';

  let defaultBg = '#ffffff';
  let defaultText = '#111827';
  let cardBg = '#ffffff';
  let borderColor = '#e5e7eb';

  if (isDark) {
    defaultBg = '#111827';
    defaultText = '#ffffff';
    cardBg = '#1f2937';
    borderColor = '#374151';
  }
  if (theme === 'midnight') {
      defaultBg = '#0f172a';
      cardBg = '#1e293b';
  }

  const bgStyle = data.backgroundImage 
    ? { backgroundImage: `url(${data.backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } 
    : { backgroundColor: data.backgroundColor || defaultBg };

  const radiusClass = {
    'none': 'rounded-none',
    'sm': 'rounded-sm',
    'md': 'rounded-md',
    'lg': 'rounded-lg',
    'xl': 'rounded-xl',
    '2xl': 'rounded-2xl',
    'full': 'rounded-3xl' 
  }[borderRadius] || 'rounded-xl';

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
      
      <div className="max-w-6xl mx-auto relative z-10">
        <Reveal enabled={enableAnimations} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={headingStyle}>{data.title}</h2>
          <p className="text-xl opacity-80 max-w-2xl mx-auto" style={bodyStyle}>{data.description || data.subtitle}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.items?.map((item: any, idx: number) => {
            const isHighlighted = item.highlight === true || item.highlight === 'true';
            
            // Parse comma-separated features
            const features = item.features ? item.features.split(',').map((f: string) => f.trim()) : [];

            return (
              <Reveal key={idx} enabled={enableAnimations} delay={idx * 100} className="h-full">
                <TiltCard enabled={design.cardStyle === 'tilt'}>
                    <div 
                        className={`h-full p-8 border flex flex-col ${radiusClass} transition-all duration-300 ${design.cardStyle === 'hover-lift' ? 'hover:-translate-y-2 hover:shadow-xl' : ''}`}
                        style={{ 
                            backgroundColor: item.backgroundColor || cardBg,
                            borderColor: isHighlighted ? primaryColor : borderColor,
                            borderWidth: isHighlighted ? '2px' : '1px',
                            boxShadow: isHighlighted ? `0 20px 25px -5px ${primaryColor}20` : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                            transform: isHighlighted ? 'scale(1.05)' : 'scale(1)',
                            zIndex: isHighlighted ? 10 : 1
                        }}
                    >
                        {isHighlighted && (
                            <div className="mb-4 text-xs font-bold uppercase tracking-widest text-center py-1.5 rounded-full" style={{ backgroundColor: `${primaryColor}20`, color: primaryColor }}>
                                Most Popular
                            </div>
                        )}
                        <h3 className="text-xl font-bold mb-2" style={headingStyle}>{item.title}</h3>
                        <div className="flex items-baseline mb-6">
                            <span className="text-4xl font-extrabold" style={{ color: isHighlighted ? primaryColor : 'inherit' }}>{item.price}</span>
                            {item.period && <span className="ml-1 opacity-60 text-sm">{item.period}</span>}
                        </div>
                        
                        <ul className="space-y-4 mb-8 flex-1">
                            {features.map((feature: string, fIdx: number) => (
                                <li key={fIdx} className="flex items-start gap-3 text-sm opacity-80" style={bodyStyle}>
                                    <div className="shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: `${primaryColor}20` }}>
                                        <Check size={12} style={{ color: primaryColor }} />
                                    </div>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <MagneticButton enabled={design.buttonStyle === 'magnetic'}>
                            <a 
                                href={item.buttonLink || '#'}
                                onClick={(e) => e.preventDefault()}
                                className={`block w-full py-3 px-6 text-center font-bold transition-all shadow-md hover:shadow-lg ${radiusClass}`}
                                style={{ 
                                    backgroundColor: isHighlighted ? primaryColor : 'transparent', 
                                    color: isHighlighted ? '#ffffff' : (data.textColor || defaultText),
                                    border: `2px solid ${primaryColor}`,
                                    opacity: isHighlighted ? 1 : 0.8
                                }}
                            >
                                {item.buttonText || 'Select Plan'}
                            </a>
                        </MagneticButton>
                    </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
