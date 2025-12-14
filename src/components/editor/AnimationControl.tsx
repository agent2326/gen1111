
import React from 'react';
import { BaseSectionConfig, DesignConfig } from '../../types';
import { Sparkles, HeartHandshake } from 'lucide-react';

interface Props {
  data: BaseSectionConfig;
  design?: DesignConfig;
  onUpdate: (key: string, value: any) => void;
}

const AnimationControl: React.FC<Props> = ({ data, design, onUpdate }) => {
  // Fallbacks to global design config if local data is missing
  const currentAnimation = data.animation || design?.animation || 'slide-up';
  const currentCardStyle = data.cardStyle || design?.cardStyle || 'flat';

  const update = (key: keyof BaseSectionConfig, value: any) => {
    onUpdate(key, value);
  };

  const animationOptions = [
    { value: 'fade-up', label: 'Fade Up (Default)' },
    { value: 'scale-up', label: 'Scale Up' },
    { value: 'slide-right', label: 'Slide Right' },
    { value: 'slide-left', label: 'Slide Left' },
    { value: 'zoom-in', label: 'Zoom In' },
    { value: 'none', label: 'No Animation' },
  ];

  const cardStyleOptions = [
    { value: 'flat', label: 'Flat (Clean)' },
    { value: 'hover-lift', label: 'Lift on Hover' },
    { value: 'tilt', label: '3D Tilt Effect' },
    { value: 'glass', label: 'Glassmorphism' },
    { value: 'border', label: 'Simple Border' },
    { value: 'glow-border', label: 'Glowing Border' },
    { value: 'neumorphic', label: 'Neumorphic (Soft UI)' },
    { value: 'shadow-stack', label: 'Shadow Stack' },
    { value: 'gradient-border', label: 'Gradient Border' },
    { value: 'float', label: 'Floating' },
  ];

  return (
    <div className="space-y-4">
      
      {/* 1. SECTION ANIMATION (Scroll Entrance) */}
      <div>
        <div className="flex items-center gap-2 mb-2">
            <Sparkles size={14} className="text-blue-600" />
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Scroll Animation</span>
        </div>
        
        <select 
            className="w-full border border-gray-200 p-2 rounded text-xs bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
            value={currentAnimation}
            onChange={(e) => update('animation', e.target.value)}
        >
            {animationOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
        </select>
      </div>

      {/* 2. CARD/ELEMENT STYLE */}
      <div className="pt-2 border-t border-gray-100 mt-2">
        <div className="flex items-center gap-2 mb-2 mt-2">
            <HeartHandshake size={14} className="text-blue-600" />
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Card Interaction Style</span>
        </div>

        <select 
            className="w-full border border-gray-200 p-2 rounded text-xs bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
            value={currentCardStyle}
            onChange={(e) => update('cardStyle', e.target.value)}
        >
            {cardStyleOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
        </select>
        <p className="text-[10px] text-gray-400 mt-1">Applies to Features, Testimonials, Team, etc.</p>
      </div>
    </div>
  );
};

export default AnimationControl;
