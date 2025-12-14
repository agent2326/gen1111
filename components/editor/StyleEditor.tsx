import React, { useState } from 'react';
import { Type, Square, Disc, ImageIcon, ChevronDown, ChevronUp, Layout, Sparkles } from 'lucide-react';
import TypographyControl from './TypographyControl';
import { DesignConfig } from '../../types';

interface StyleEditorProps {
  sectionId: string;
  data: any;
  blockIndex?: number;
  design?: DesignConfig;
  onUpdate: (key: string, value: any) => void;
  onImageUploadTrigger: (section: string, key: string, index?: number) => void;
}

const CollapsibleSection = ({ title, icon: Icon, children, defaultOpen = false }: { title: string, icon?: any, children: React.ReactNode, defaultOpen?: boolean }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white mb-3 shadow-sm transition-all">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 transition-colors outline-none cursor-pointer"
      >
        <div className="flex items-center gap-2">
           {Icon && <Icon size={14} className="text-blue-600"/>}
           <span className="text-xs font-bold text-gray-600 uppercase tracking-wide">{title}</span>
        </div>
        {isOpen ? <ChevronUp size={14} className="text-gray-400"/> : <ChevronDown size={14} className="text-gray-400"/>}
      </button>
      {isOpen && (
        <div className="p-4 border-t border-gray-100 animate-in slide-in-from-top-1 duration-200">
          {children}
        </div>
      )}
    </div>
  );
};

const StyleEditor: React.FC<StyleEditorProps> = ({ sectionId, data, blockIndex, design, onUpdate, onImageUploadTrigger }) => {
    if (!data) return <div className="p-4 text-gray-500 text-sm">Select a section to edit styles.</div>;

    const updateStyle = (key: string, value: any) => {
        onUpdate(key, value);
    };

    return (
      <div className="space-y-2">
        {/* Navbar Layout Section */}
        {sectionId === 'navbar' && (
            <CollapsibleSection title="Layout & Position" icon={Layout} defaultOpen={true}>
                <div>
                    <label className="block text-xs font-medium text-gray-500 mb-2">Positioning</label>
                    <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
                        <button onClick={() => updateStyle('position', 'fixed')} className={`flex-1 py-1.5 text-[10px] font-medium rounded uppercase transition-all ${(data.position || 'fixed') === 'fixed' ? 'bg-white text-blue-600 shadow' : 'text-gray-500 hover:text-gray-900'}`}>Fixed</button>
                        <button onClick={() => updateStyle('position', 'absolute')} className={`flex-1 py-1.5 text-[10px] font-medium rounded uppercase transition-all ${data.position === 'absolute' ? 'bg-white text-blue-600 shadow' : 'text-gray-500 hover:text-gray-900'}`}>Overlay</button>
                        <button onClick={() => updateStyle('position', 'relative')} className={`flex-1 py-1.5 text-[10px] font-medium rounded uppercase transition-all ${data.position === 'relative' ? 'bg-white text-blue-600 shadow' : 'text-gray-500 hover:text-gray-900'}`}>Normal</button>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-2 leading-tight">
                        <strong>Fixed:</strong> Sticks to top, smart hide.<br/>
                        <strong>Overlay:</strong> Transparent over Hero.<br/>
                        <strong>Normal:</strong> Scrolls with page.
                    </p>
                </div>
            </CollapsibleSection>
        )}

        {/* Typography Section */}
        <CollapsibleSection title="Typography Override" icon={Type} defaultOpen={sectionId !== 'navbar'}>
            <div className="space-y-6">
                <TypographyControl label="Heading Styles (H1-H3)" prefix="heading" currentData={data} onUpdate={updateStyle} />
                <TypographyControl label="Body Text (P)" prefix="body" currentData={data} onUpdate={updateStyle} />
            </div>
        </CollapsibleSection>

        {/* Background Section */}
        <CollapsibleSection title="Background" icon={Square} defaultOpen={false}>
          <div className="space-y-4">
             {/* Background Type Toggle */}
             <div className="flex gap-1 p-1 bg-gray-100 rounded-lg mb-3">
                 <button onClick={() => updateStyle('backgroundType', 'solid')} className={`flex-1 py-1.5 text-[10px] font-medium rounded uppercase transition-all flex items-center justify-center gap-1 ${(data.backgroundType || 'solid') === 'solid' ? 'bg-white text-blue-600 shadow' : 'text-gray-500 hover:text-gray-900'}`}><Square size={12}/> Solid</button>
                 <button onClick={() => updateStyle('backgroundType', 'gradient')} className={`flex-1 py-1.5 text-[10px] font-medium rounded uppercase transition-all flex items-center justify-center gap-1 ${data.backgroundType === 'gradient' ? 'bg-white text-blue-600 shadow' : 'text-gray-500 hover:text-gray-900'}`}><Disc size={12}/> Gradient</button>
             </div>

             {/* Gradient Controls */}
             {data.backgroundType === 'gradient' && (
               <div className="mb-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <label className="block text-[10px] font-bold text-blue-800 mb-2 uppercase">Gradient Style</label>
                  <div className="flex gap-2 mb-3">
                      <button onClick={() => updateStyle('gradientType', 'linear')} className={`flex-1 py-1 text-xs border rounded ${data.gradientType !== 'radial' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200'}`}>Linear ↗</button>
                      <button onClick={() => updateStyle('gradientType', 'radial')} className={`flex-1 py-1 text-xs border rounded ${data.gradientType === 'radial' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200'}`}>Radial O</button>
                  </div>
                  
                  {data.gradientType !== 'radial' && (
                    <div className="mb-2">
                       <div className="flex justify-between mb-1">
                          <label className="text-[10px] text-blue-800">Angle</label>
                          <span className="text-[10px] font-mono text-blue-600">{data.gradientAngle || 135}°</span>
                       </div>
                       <input 
                          type="range" min="0" max="360" step="45" 
                          value={data.gradientAngle || 135} 
                          onChange={(e) => updateStyle('gradientAngle', e.target.value)}
                          className="w-full h-1 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                       />
                    </div>
                  )}
               </div>
             )}

             {/* Colors */}
             <div className="grid grid-cols-1 gap-3">
                 {(data.backgroundType === 'gradient') ? (
                     <>
                        <div>
                           <label className="block text-xs font-medium text-gray-500 mb-1">Start Color</label>
                           <div className="flex gap-2 items-center">
                              <div className="h-8 w-8 rounded border border-gray-200 overflow-hidden shrink-0 relative">
                                 <input type="color" value={data.gradientStart || '#ffffff'} onChange={(e) => updateStyle('gradientStart', e.target.value)} className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer p-0 border-0" />
                              </div>
                              <input type="text" value={data.gradientStart || ''} onChange={(e) => updateStyle('gradientStart', e.target.value)} className="flex-1 border p-1.5 rounded text-sm font-mono" placeholder="#ffffff" />
                           </div>
                        </div>
                        <div>
                           <label className="block text-xs font-medium text-gray-500 mb-1">End Color</label>
                           <div className="flex gap-2 items-center">
                              <div className="h-8 w-8 rounded border border-gray-200 overflow-hidden shrink-0 relative">
                                 <input type="color" value={data.gradientEnd || '#f3f4f6'} onChange={(e) => updateStyle('gradientEnd', e.target.value)} className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer p-0 border-0" />
                              </div>
                              <input type="text" value={data.gradientEnd || ''} onChange={(e) => updateStyle('gradientEnd', e.target.value)} className="flex-1 border p-1.5 rounded text-sm font-mono" placeholder="#f3f4f6" />
                           </div>
                        </div>
                     </>
                 ) : (
                     <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Solid Color</label>
                        <div className="flex gap-2 items-center">
                           <div className="h-8 w-8 rounded border border-gray-200 overflow-hidden shrink-0 relative">
                              <input type="color" value={data.backgroundColor || '#ffffff'} onChange={(e) => updateStyle('backgroundColor', e.target.value)} className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer p-0 border-0" />
                           </div>
                           <input type="text" value={data.backgroundColor || ''} onChange={(e) => updateStyle('backgroundColor', e.target.value)} className="flex-1 border p-1.5 rounded text-sm font-mono" placeholder="Default" />
                        </div>
                     </div>
                 )}
                 
                 <div className="pt-2 border-t border-gray-100 mt-2">
                    <label className="block text-xs font-medium text-gray-500 mb-1">Text Color Override</label>
                    <div className="flex gap-2 items-center">
                       <div className="h-8 w-8 rounded border border-gray-200 overflow-hidden shrink-0 relative">
                          <input type="color" value={data.textColor || '#000000'} onChange={(e) => updateStyle('textColor', e.target.value)} className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer p-0 border-0" />
                       </div>
                       <input type="text" value={data.textColor || ''} onChange={(e) => updateStyle('textColor', e.target.value)} className="flex-1 border p-1.5 rounded text-sm font-mono" placeholder="Default" />
                    </div>
                 </div>
             </div>
          </div>
        </CollapsibleSection>

        {/* Background Image Section */}
        <CollapsibleSection title="Background Image" icon={ImageIcon} defaultOpen={false}>
             <div className="flex gap-2">
                 <input className="flex-1 border p-2 rounded text-sm" value={data.backgroundImage || ''} onChange={(e) => updateStyle('backgroundImage', e.target.value)} placeholder="Image URL" />
                 <button onClick={() => onImageUploadTrigger(sectionId, 'backgroundImage', blockIndex)} className="p-2 bg-gray-100 rounded hover:bg-gray-200"><ImageIcon size={18}/></button>
             </div>
        </CollapsibleSection>
        
        {/* Card Style Section */}
        <CollapsibleSection title="Card Style" icon={Layout} defaultOpen={false}>
            <div className="grid grid-cols-2 gap-1">
                {['flat', 'hover-lift', 'glass', 'tilt', 'border', 'neumorphic', 'float', 'glow-border', 'pressed', 'skeuomorphic', 'shadow-stack', 'outline-offset', 'gradient-border'].map((style) => (
                    <button key={style} onClick={() => updateStyle('cardStyle', style)} className={`px-2 py-1.5 text-[10px] border rounded capitalize transition-all ${ (data.cardStyle || 'flat') === style ? 'bg-purple-50 border-purple-500 text-purple-700 font-medium' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}>{style.replace('-', ' ')}</button>
                ))}
            </div>
        </CollapsibleSection>

        {/* Effects Section */}
        <CollapsibleSection title="Effects & Borders" icon={Sparkles} defaultOpen={false}>
            <div className="space-y-3">
                <label className="flex items-center justify-between"><span className="text-sm text-gray-700">Parallax Effect</span><input type="checkbox" checked={data.enableParallax || false} onChange={(e) => updateStyle('enableParallax', e.target.checked)} className="rounded text-blue-600" /></label>
                <label className="flex items-center justify-between"><span className="text-sm text-gray-700">Hover Scale Effect</span><input type="checkbox" checked={data.enableHoverEffect || false} onChange={(e) => updateStyle('enableHoverEffect', e.target.checked)} className="rounded text-blue-600" /></label>
                <label className="flex items-center justify-between"><span className="text-sm text-gray-700">Grayscale</span><input type="checkbox" checked={data.enableGrayscale || false} onChange={(e) => updateStyle('enableGrayscale', e.target.checked)} className="rounded text-blue-600" /></label>
                <label className="flex items-center justify-between"><span className="text-sm text-gray-700">Sepia Filter</span><input type="checkbox" checked={data.enableSepia || false} onChange={(e) => updateStyle('enableSepia', e.target.checked)} className="rounded text-blue-600" /></label>
                <label className="flex items-center justify-between"><span className="text-sm text-gray-700">Add Border</span><input type="checkbox" checked={data.enableBorder || false} onChange={(e) => updateStyle('enableBorder', e.target.checked)} className="rounded text-blue-600" /></label>
            </div>
        </CollapsibleSection>
      </div>
    );
};

export default StyleEditor;