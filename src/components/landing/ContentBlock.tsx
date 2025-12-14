
import React from 'react';
import Features from './Features';
import Gallery from './Gallery';
import Testimonials from './Testimonials';
import Timeline from './Timeline';
import Process from './Process';
import Team from './Team';
import TwoColumnInfo from './TwoColumnInfo';
import Steps from './Steps';
import Manifesto from './Manifesto';
import ValueProposition from './ValueProposition';
import Philosophy from './Philosophy';
import PullQuotes from './PullQuotes';
import ContactForm from './ContactForm';
import CTA from './CTA';
import Pricing from './Pricing';
import FAQ from './FAQ';
import Stats from './Stats';
import Logos from './Logos';
import { ContentBlock } from '../../types';
import { getTypographyStyle } from '../../utils/styleUtils';

interface ContentBlockRendererProps {
  id: string;
  data: ContentBlock;
  theme: string;
  primaryColor: string;
  secondaryColor?: string;
  fontHeading: string;
  fontBody: string;
  borderRadius?: string;
  enableAnimations: boolean;
  design?: any;
  onSelect?: () => void;
}

const ContentBlockRenderer: React.FC<ContentBlockRendererProps> = ({ 
  data, 
  id,
  ...props 
}) => {
  // If block is hidden - don't render it
  if (!data.show) return null;

  // Normalize type
  const type = data.type;

  switch (type) {
    case 'features':
      return <Features id={id} data={data as any} {...props} secondaryColor={props.secondaryColor || props.primaryColor} borderRadius={props.borderRadius || 'lg'} />;
    
    case 'gallery':
      return <Gallery id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;
    
    case 'testimonials':
      return <Testimonials id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;
    
    case 'timeline':
      return <Timeline id={id} data={data as any} {...props} secondaryColor={props.secondaryColor || props.primaryColor} borderRadius={props.borderRadius || 'lg'} />;
    
    case 'process':
      return <Process id={id} data={data as any} {...props} secondaryColor={props.secondaryColor || props.primaryColor} borderRadius={props.borderRadius || 'lg'} />;
    
    case 'team':
      return <Team id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;
    
    case 'steps':
      return <Steps id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;
      
    case 'manifesto':
      return <Manifesto id={id} data={data as any} {...props} />;

    case 'value-proposition': 
    case 'valueProposition':
      return <ValueProposition id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;

    case 'philosophy':
      return <Philosophy id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;

    case 'pull-quotes':
    case 'pullQuotes':
      return <PullQuotes id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;

    case 'two-column-info':
    case 'twoColumnInfo':
      return <TwoColumnInfo id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;
    
    case 'cta':
      return <CTA id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} buttonTextColor={props.theme === 'dark' ? '#000000' : '#ffffff'} />;

    case 'contactForm':
      return <ContactForm id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;

    case 'pricing':
      return <Pricing id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;

    case 'faq':
      return <FAQ id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;

    case 'stats':
      return <Stats id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;

    case 'logos':
      return <Logos id={id} data={data as any} {...props} borderRadius={props.borderRadius || 'lg'} />;
      
    // DEFAULT BLOCK (If type not found or is Generic Content)
    default:
        // Use style utility for generic blocks
        const headingStyle = getTypographyStyle(data.headingTypography, props.fontHeading);
        const bodyStyle = getTypographyStyle(data.bodyTypography, props.fontBody);

      return (
        <section 
          id={id}
          onClick={props.onSelect}
          className={`relative group cursor-pointer border-2 border-transparent hover:border-blue-500 transition-all duration-200 ${data.padding || 'py-20'}`}
          style={{ 
            backgroundColor: data.backgroundColor || '#ffffff',
            color: data.textColor || '#000000' 
          }}
        >
          <div className="container mx-auto px-4 max-w-4xl text-center">
             {data.title && (
               <h2 className="text-4xl font-bold mb-6" style={headingStyle}>
                 {data.title}
               </h2>
             )}
             {data.content && (
               <div className="prose prose-lg mx-auto whitespace-pre-wrap" style={bodyStyle}>
                 {data.content}
               </div>
             )}
             {data.image && (
                 <div className="mt-8">
                     <img src={data.image} alt={data.title} className="rounded-lg shadow-lg mx-auto max-h-[500px] object-cover" />
                 </div>
             )}
          </div>
        </section>
      );
  }
};

export default ContentBlockRenderer;
