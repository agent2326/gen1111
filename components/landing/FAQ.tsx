
import React, { useState } from 'react';
import { DesignConfig, TypographySettings } from '../../types';
import Reveal from './Reveal';
import { Plus, Minus, HelpCircle } from 'lucide-react';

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

const FAQ: React.FC<Props> = ({ 
    id, data, theme, fontHeading, fontBody, primaryColor, borderRadius, enableAnimations, 
    design = { animation: 'slide-up', animationDuration: 'normal' }, 
    onSelect 
}) => {
  if (!data.show) return null;
  
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const isDark = theme === 'dark' || theme === 'midnight' || theme === 'high-contrast-dark';
  const defaultBg = isDark ? '#111827' : '#ffffff';
  const defaultText = isDark ? '#ffffff' : '#111827';
  const itemBg = isDark ? '#1f2937' : '#f9fafb';
  const borderColor = isDark ? 'border-gray-700' : 'border-gray-100';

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

      <div className="max-w-3xl mx-auto relative z-10">
        <Reveal enabled={enableAnimations} className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 rounded-full mb-6 bg-opacity-10" style={{ backgroundColor: `${primaryColor}20` }}>
             <HelpCircle size={24} style={{ color: primaryColor }} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={headingStyle}>{data.title}</h2>
          {data.description && <p className="text-xl opacity-80" style={bodyStyle}>{data.description}</p>}
        </Reveal>

        <div className="space-y-4">
          {data.items?.map((item: any, idx: number) => {
            const isOpen = openIndex === idx;
            // Support both old 'title/description' and new 'question/answer' keys
            const question = item.question || item.title;
            const answer = item.answer || item.description;

            return (
              <Reveal key={idx} enabled={enableAnimations} delay={idx * 50}>
                <div 
                    className={`${radiusClass} border overflow-hidden transition-all duration-300 ${isOpen ? 'shadow-md' : 'hover:shadow-sm'} ${borderColor}`}
                    style={{ backgroundColor: isOpen ? (isDark ? '#2d3748' : '#ffffff') : itemBg }}
                >
                    <button 
                        onClick={(e) => { e.stopPropagation(); setOpenIndex(isOpen ? null : idx); }}
                        className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                    >
                        <span className="font-bold text-lg pr-8" style={{ ...headingStyle, color: isOpen ? primaryColor : 'inherit' }}>{question}</span>
                        <div 
                            className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'rotate-180' : ''}`}
                            style={{ backgroundColor: isOpen ? primaryColor : 'transparent', color: isOpen ? '#ffffff' : primaryColor }}
                        >
                            {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                        </div>
                    </button>
                    <div 
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                        <div className="p-6 pt-0 text-base opacity-80 leading-relaxed border-t border-dashed border-gray-200 dark:border-gray-700 mt-2" style={bodyStyle}>
                            <div className="pt-4">{answer}</div>
                        </div>
                    </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
