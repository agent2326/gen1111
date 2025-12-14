
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Download, LayoutTemplate, Type, MessageSquare, Menu, Eye, Code, ChevronRight, Plus, Image as ImageIcon, Settings, Trash2, Globe, Palette, Shuffle, RefreshCw, X, AlignJustify, ArrowRight, ArrowDown, EyeOff, FileText, FileJson, Upload, Save, Sparkles } from 'lucide-react';
import JSZip from 'jszip';

import { LandingPageConfig, DEFAULT_CONFIG, ContentBlock, Theme, BorderRadius } from './types';
import { generateLandingPageConfig, translateLandingPageConfig } from './services/geminiService';
import { generateHtml, generateWordPressTheme, generateCss, generateJs } from './services/exportService';

import Navbar from './components/landing/Navbar';
import Hero from './components/landing/Hero';
import Features from './components/landing/Features';
import Gallery from './components/landing/Gallery';
import Testimonials from './components/landing/Testimonials';
import CTA from './components/landing/CTA';
import ContactForm from './components/landing/ContactForm';
import Footer from './components/landing/Footer';
import Timeline from './components/landing/Timeline';
import Team from './components/landing/Team';
import TwoColumnInfo from './components/landing/TwoColumnInfo';
import Steps from './components/landing/Steps';
import Process from './components/landing/Process';
import Manifesto from './components/landing/Manifesto';
import ValueProposition from './components/landing/ValueProposition';
import Philosophy from './components/landing/Philosophy';
import PullQuotes from './components/landing/PullQuotes';
import Pricing from './components/landing/Pricing';
import FAQ from './components/landing/FAQ';
import Stats from './components/landing/Stats';
import Logos from './components/landing/Logos';
import ContentBlockRenderer from './components/landing/ContentBlock';
import PreviewFrame from './components/PreviewFrame';
import StyleEditor from './components/editor/StyleEditor';
import ContentEditor from './components/editor/ContentEditor';

import { PREFILLED_DATA, AVAILABLE_LANGUAGES, AVAILABLE_FONTS, AI_AVAILABLE_BLOCKS, THEME_PRESETS, getSectionIcon } from './constants';

interface SavedProject {
  id: string;
  name: string;
  date: string;
  config: LandingPageConfig;
}

function App() {
  const [config, setConfig] = useState<LandingPageConfig>(DEFAULT_CONFIG);
  const [activeSection, setActiveSection] = useState<string>('global');
  const [activeTab, setActiveTab] = useState<'content' | 'style'>('content');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentLang, setCurrentLang] = useState('en');
  const [isTranslating, setIsTranslating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [viewMode, setViewMode] = useState<'editor' | 'preview' | 'split'>('split');
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [useSingleFont, setUseSingleFont] = useState(true);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const [savedProjects, setSavedProjects] = useState<SavedProject[]>([]);
    
  // AI Block Selection State
  const [selectedAiBlocks, setSelectedAiBlocks] = useState<string[]>([]);
  const [generationMode, setGenerationMode] = useState<'short' | 'medium' | 'long'>('medium');
  const [generationLanguage, setGenerationLanguage] = useState<string>('en');
    
  const fileInputRef = useRef<HTMLInputElement>(null);
  const projectImportInputRef = useRef<HTMLInputElement>(null);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const [activeImageField, setActiveImageField] = useState<{section: string, index?: number, key: string} | null>(null);

  // Load Saved Projects from LocalStorage on mount
  useEffect(() => {
      const saved = localStorage.getItem('landing-gen-projects');
      if (saved) {
          try {
              setSavedProjects(JSON.parse(saved));
          } catch (e) {
              console.error("Failed to load projects", e);
          }
      }
  }, []);

  // Ensure config has design object
  useEffect(() => {
     if (!config.design) {
         setConfig(prev => ({
             ...prev,
             design: { animation: 'slide-up', buttonStyle: 'rounded', animationDuration: 'normal' }
         }));
     } else if (!config.design.animationDuration) {
         setConfig(prev => ({
             ...prev,
             design: { ...prev.design, animationDuration: 'normal' }
         }));
     }
  }, [config.design]);

  const handleReloadPreview = () => {
    setPreviewKey(prev => prev + 1);
  };

  const saveProject = () => {
      const name = prompt("Enter project name:", config.navbar.logoText || "My Landing Page");
      if (!name) return;

      const newProject: SavedProject = {
          id: Date.now().toString(),
          name,
          date: new Date().toLocaleDateString(),
          config: config
      };

      const updatedProjects = [newProject, ...savedProjects];
      setSavedProjects(updatedProjects);
      localStorage.setItem('landing-gen-projects', JSON.stringify(updatedProjects));
      alert("Project saved successfully!");
  };

  const loadProject = (project: SavedProject) => {
      if (window.confirm(`Load project "${project.name}"? Unsaved changes will be lost.`)) {
          setConfig(project.config);
          setShowProjectModal(false);
          handleReloadPreview();
      }
  };

  const deleteProject = (id: string) => {
      if (window.confirm("Are you sure you want to delete this project?")) {
          const updatedProjects = savedProjects.filter(p => p.id !== id);
          setSavedProjects(updatedProjects);
          localStorage.setItem('landing-gen-projects', JSON.stringify(updatedProjects));
      }
  };

  const exportProjectJson = () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(config, null, 2));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", `project-${config.navbar.logoText.replace(/\s+/g, '-').toLowerCase()}.json`);
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
  };

  const handleImportProjectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
          try {
              const json = JSON.parse(event.target?.result as string);
              if (json.hero && json.navbar) {
                  setConfig(json);
                  setShowProjectModal(false);
                  handleReloadPreview();
              } else {
                  alert("Invalid project file.");
              }
          } catch (e) {
              alert("Error parsing JSON file.");
          }
      };
      reader.readAsText(file);
      e.target.value = '';
  };

  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) return;
    setIsGenerating(true);
    try {
      const selectedLangLabel = AVAILABLE_LANGUAGES.find(l => l.code === generationLanguage)?.label || 'English';
      
      // 1. Capture current visual state
      const currentStyle = {
          theme: config.theme,
          primaryColor: config.primaryColor,
          secondaryColor: config.secondaryColor,
          fontHeading: config.fontHeading,
          fontBody: config.fontBody,
          borderRadius: config.borderRadius
      };

      // 2. Pass to service
      const newConfig = await generateLandingPageConfig(
          aiPrompt, 
          selectedAiBlocks, 
          generationMode, 
          selectedLangLabel,
          currentStyle 
      );

      if (newConfig) {
        // Ensure language settings persist
        newConfig.navbar.supportedLanguages = ['en', 'ua', 'ru'];
        
        // Safety check: ensure design object exists
        if (!newConfig.design) newConfig.design = { animation: 'slide-up', buttonStyle: 'rounded', animationDuration: 'normal' };
        
        setConfig(newConfig);
        setCurrentLang('en');
        setUseSingleFont(newConfig.fontHeading === newConfig.fontBody);
        handleReloadPreview();
        setShowAddMenu(false);
      } else {
        alert("Could not generate configuration. Please try a different prompt.");
      }
    } catch (e) {
      console.error(e);
      alert("An error occurred during generation.");
    } finally {
      setIsGenerating(false);
    }
  };

  const updateConfig = useCallback((section: string, key: string, value: any) => { 
    setConfig((prev: any) => ({ ...prev, [section]: { ...prev[section], [key]: value } })); 
  }, []);

  const updateBlock = useCallback((id: string, key: string, value: any) => { 
    setConfig(prev => ({ ...prev, contentBlocks: prev.contentBlocks.map(b => b.id === id ? { ...b, [key]: value } : b) })); 
  }, []);

  const updateBlockItem = useCallback((blockId: string, index: number, key: string, value: any) => { 
    setConfig(prev => ({ ...prev, contentBlocks: prev.contentBlocks.map(b => { 
      if (b.id !== blockId) return b; 
      const newItems = [...(b.items || [])]; 
      newItems[index] = { ...newItems[index], [key]: value }; 
      return { ...b, items: newItems }; 
    }) })); 
  }, []);

  const removeBlockItem = useCallback((blockId: string, index: number) => { 
    setConfig(prev => ({ ...prev, contentBlocks: prev.contentBlocks.map(b => { 
      if (b.id !== blockId) return b; 
      const newItems = [...(b.items || [])]; 
      newItems.splice(index, 1); 
      return { ...b, items: newItems }; 
    }) })); 
  }, []);

  const addBlockItem = useCallback((blockId: string) => { 
    setConfig(prev => ({ ...prev, contentBlocks: prev.contentBlocks.map(b => { 
      if (b.id !== blockId) return b; 
      const newItem = { title: 'New Item', description: 'Description', text: 'Item Text' }; 
      return { ...b, items: [...(b.items || []), newItem] }; 
    }) })); 
  }, []);

  const updateSingletonItem = useCallback((section: string, index: number, key: string, value: any) => { 
    setConfig((prev: any) => { 
      const newItems = [...prev[section].items]; 
      newItems[index] = { ...newItems[index], [key]: value }; 
      return { ...prev, [section]: { ...prev[section], items: newItems } }; 
    }); 
  }, []);

  const removeSingletonItem = useCallback((section: string, index: number) => { 
    setConfig((prev: any) => { 
      const newItems = [...prev[section].items]; 
      newItems.splice(index, 1); 
      return { ...prev, [section]: { ...prev[section], items: newItems } }; 
    }); 
  }, []);

  const addSingletonItem = useCallback((section: string) => { 
      setConfig((prev: any) => { 
          let newItem: any = { title: 'New Item', description: 'Description', text: 'Text', name: 'Name', role: 'Role', content: 'Content', quote: 'Quote', author: 'Author' };
          
          if (section === 'philosophy') {
              newItem = { title: 'New Principle', content: 'Content goes here.', icon: '1', backgroundColor: '#f3f4f6', titleColor: '#000000', textColor: '#4b5563', titleFontSize: '24' };
          }
          
          return { ...prev, [section]: { ...prev[section], items: [...prev[section].items, newItem] } }; 
      }); 
  }, []);

  // Handlers for ContentEditor
  const handleItemAdd = useCallback(() => {
    if (activeSection.startsWith('block-')) {
        const blockId = activeSection.replace('block-', '');
        addBlockItem(blockId);
    } else {
        addSingletonItem(activeSection);
    }
  }, [activeSection, addBlockItem, addSingletonItem]);

  const handleItemRemove = useCallback((index: number) => {
    if (activeSection.startsWith('block-')) {
        const blockId = activeSection.replace('block-', '');
        removeBlockItem(blockId, index);
    } else {
        removeSingletonItem(activeSection, index);
    }
  }, [activeSection, removeBlockItem, removeSingletonItem]);

  const handleItemUpdate = useCallback((index: number, key: string, value: any) => {
    if (activeSection.startsWith('block-')) {
        const blockId = activeSection.replace('block-', '');
        updateBlockItem(blockId, index, key, value);
    } else {
        updateSingletonItem(activeSection, index, key, value);
    }
  }, [activeSection, updateBlockItem, updateSingletonItem]);

  const handleImageUploadTrigger = (section: string, key: string, index?: number) => { setActiveImageField({ section, key, index }); fileInputRef.current?.click(); };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => { const file = e.target.files?.[0]; if (!file || !activeImageField) return; const reader = new FileReader(); reader.onloadend = () => { const base64 = reader.result as string; const { section, key, index } = activeImageField; if (section.startsWith('block-')) { const blockId = section.replace('block-', ''); if (index !== undefined) { updateBlockItem(blockId, index, key, base64); } else { updateBlock(blockId, key, base64); } } else if (index !== undefined) { updateSingletonItem(section, index, key, base64); } else { updateConfig(section, key, base64); } }; reader.readAsDataURL(file); e.target.value = ''; };
  const randomizeColors = () => { const colors = ['#2563eb', '#4f46e5', '#db2777', '#dc2626', '#d97706', '#059669', '#0891b2', '#7c3aed']; const primary = colors[Math.floor(Math.random() * colors.length)]; let secondary = colors[Math.floor(Math.random() * colors.length)]; while(secondary === primary) secondary = colors[Math.floor(Math.random() * colors.length)]; setConfig(prev => ({ ...prev, primaryColor: primary, secondaryColor: secondary })); };
  const randomizeSectionBackgrounds = () => { const bgs = ['#ffffff', '#f8fafc', '#f3f4f6', '#f0f9ff', '#f5f3ff', '#fff1f2', '#fff7ed', '#f0fdf4']; const sections = ['navbar', 'hero', 'features', 'gallery', 'testimonials', 'cta', 'contactForm', 'timeline', 'process', 'team', 'twoColumnInfo', 'steps', 'manifesto', 'valueProposition', 'philosophy', 'footer']; setConfig(prev => { const next = { ...prev }; sections.forEach(sec => { // @ts-ignore
  if(next[sec]) next[sec] = { ...next[sec], backgroundColor: bgs[Math.floor(Math.random() * bgs.length)] }; }); return next; }); };
  const handleSectionSelect = (id: string) => { setActiveSection(id); setActiveTab('content'); };
  const removeSection = (id: string) => { if (id.startsWith('block-')) { const blockId = id.replace('block-', ''); setConfig(prev => ({ ...prev, contentBlocks: prev.contentBlocks.filter(b => b.id !== blockId), sectionOrder: prev.sectionOrder.filter(s => s !== id) })); } else { updateConfig(id, 'show', false); } setActiveSection('global'); };

  const addNewBlock = (type: string) => {
    const newId = Math.random().toString(36).substr(2, 9);
    
    // Get prefilled data or fallback
    const defaultData = PREFILLED_DATA[type] || {};

    const newBlock: ContentBlock = {
      id: newId,
      // @ts-ignore
      type: type,
      title: defaultData.title || `New ${type.charAt(0).toUpperCase() + type.slice(1)}`,
      show: true,
      description: defaultData.description || "Description placeholder...",
      // Deep copy items to avoid reference issues
      items: defaultData.items ? JSON.parse(JSON.stringify(defaultData.items)) : [],
      // Copy other properties
      ...defaultData
    };
    
    // Fallback logic for legacy types if needed
    if (!PREFILLED_DATA[type]) {
       if (type === 'features') newBlock.items = [{ title: 'Feature', description: 'Desc', icon: 'Zap' }];
    }

    setConfig(prev => ({
      ...prev,
      contentBlocks: [...prev.contentBlocks, newBlock],
      sectionOrder: [...prev.sectionOrder, `block-${newId}`]
    }));
    
    setActiveSection(`block-${newId}`);
    setShowAddMenu(false);
  };

  const handleLanguageToggle = async () => { if (isTranslating) return; const supported = config.navbar.supportedLanguages && config.navbar.supportedLanguages.length > 0 ? config.navbar.supportedLanguages : ['en', 'ua', 'ru']; const currentIndex = supported.indexOf(currentLang); const nextIndex = (currentIndex + 1) % supported.length; const nextLang = supported[nextIndex]; setIsTranslating(true); const translated = await translateLandingPageConfig(config, nextLang); if (translated) { setConfig(translated); setCurrentLang(nextLang); } setIsTranslating(false); };
    
  const toggleTheme = () => { 
      const isDarkTheme = ['dark', 'midnight', 'high-contrast-dark', 'ocean', 'forest', 'wine', 'cyberpunk', 'luxury', 'navy', 'hacker', 'dim', 'dracula', 'nord', 'coffee'].includes(config.theme);
      const nextTheme = isDarkTheme ? 'light' : 'dark';
      setConfig(prev => ({ ...prev, theme: nextTheme, ...(THEME_PRESETS[nextTheme] || {}) })); 
  };

  const handleExport = async (format: 'react' | 'html' | 'wordpress') => {
      const zip = new JSZip();
      
      if (format === 'html') {
          const css = generateCss(config);
          zip.file("css/style.css", css);
          const js = generateJs();
          zip.file("js/script.js", js);
          const mainHtml = generateHtml(config, true, currentLang);
          zip.file("index.html", mainHtml);
          const supported = config.navbar.supportedLanguages || ['en'];
          
          for (const lang of supported) {
              if (lang === currentLang) {
                  const html = generateHtml(config, true, lang);
                  zip.file(`index-${lang}.html`, html);
              } else {
                  try {
                      const translatedConfig = await translateLandingPageConfig(config, lang);
                      if (translatedConfig) {
                          const html = generateHtml(translatedConfig, true, lang);
                          zip.file(`index-${lang}.html`, html);
                      }
                  } catch (e) {
                      console.error(`Failed to generate HTML for ${lang}`, e);
                  }
              }
          }
      } else if (format === 'wordpress') {
          const html = generateHtml(config, true, currentLang);
          const wpFiles = generateWordPressTheme(config, html);
          Object.entries(wpFiles).forEach(([name, content]) => {
              zip.file(name, content as string);
          });
          zip.file("screenshot.png", "");
      } else if (format === 'react') {
          zip.file("package.json", `
{ "name": "landing-page", "version": "1.0.0", "dependencies": { "react": "^18.2.0", "react-dom": "^18.2.0", "lucide-react": "^0.263.1", "framer-motion": "^10.16.4" }, "scripts": { "start": "react-scripts start", "build": "react-scripts build" } }`);
          zip.file("src/landing-page-config.json", JSON.stringify(config, null, 2));
          zip.file("src/App.tsx", "/* Import config from landing-page-config.json and use components to render. Full source export coming soon. */");
          zip.file("public/index.html", generateHtml(config, false));
      }
      
      const blob = await zip.generateAsync({type:"blob"});
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `landing-page-${format}.zip`;
      a.click();
      URL.revokeObjectURL(url);
      setShowExportModal(false);
  };

  const updateField = useCallback((key: string, value: any) => {
    if (activeSection.startsWith('block-')) {
        const blockId = activeSection.replace('block-', '');
        updateBlock(blockId, key, value);
    } else {
        updateConfig(activeSection, key, value);
    }
  }, [activeSection, updateBlock, updateConfig]);

  const renderEditor = () => {
    if (activeSection === 'global') {
        return (
            <div className="p-6 space-y-8 pb-20">
              {/* --- AI GENERATOR PANEL START --- */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-100 shadow-sm">
                  <h3 className="text-sm font-bold text-blue-900 mb-3 flex items-center gap-2">
                      <Sparkles size={16} className="text-blue-600"/> 
                      AI Website Generator
                  </h3>
                  <textarea 
                      value={aiPrompt} 
                      onChange={(e) => setAiPrompt(e.target.value)} 
                      placeholder="Describe your landing page (e.g., 'Modern coffee shop in beige tones')..." 
                      className="w-full border border-blue-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none min-h-[80px] bg-white mb-3"
                  />
                  
                  <div className="flex gap-2">
                      <select 
                          value={generationMode} 
                          onChange={(e) => setGenerationMode(e.target.value as any)}
                          className="text-xs border border-blue-200 rounded p-2 bg-white text-gray-600 outline-none"
                      >
                          <option value="short">Short</option>
                          <option value="medium">Normal</option>
                          <option value="long">Detailed</option>
                      </select>
                      
                      <button 
                          onClick={handleAiGenerate} 
                          disabled={isGenerating || !aiPrompt.trim()}
                          className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-bold text-white transition-all ${isGenerating || !aiPrompt.trim() ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5'}`}
                      >
                          {isGenerating ? <RefreshCw size={16} className="animate-spin"/> : <Sparkles size={16}/>}
                          {isGenerating ? 'Generating...' : 'Generate Site'}
                      </button>
                  </div>
              </div>
              {/* --- AI GENERATOR PANEL END --- */}

                <div>
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Palette size={18}/> Theme</h3>
                    <div className="mb-4">
                        <label className="block text-xs font-medium text-gray-500 mb-1">Select Preset</label>
                        <select value={config.theme} onChange={(e) => { const t = e.target.value as Theme; setConfig(prev => ({ ...prev, theme: t, ...(THEME_PRESETS[t] || {}) })); }} className="w-full border rounded-lg p-2 bg-white">
                            {Object.keys(THEME_PRESETS).map(t => (<option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1).replace(/-/g, ' ')}</option>))}
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Primary Color</label>
                            <div className="flex gap-2">
                                <input type="color" value={config.primaryColor} onChange={(e) => setConfig(prev => ({ ...prev, primaryColor: e.target.value }))} className="h-8 w-8 rounded cursor-pointer border-0" />
                                <input type="text" value={config.primaryColor} onChange={(e) => setConfig(prev => ({ ...prev, primaryColor: e.target.value }))} className="flex-1 border rounded px-2 text-sm font-mono" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Secondary Color</label>
                            <div className="flex gap-2">
                                <input type="color" value={config.secondaryColor} onChange={(e) => setConfig(prev => ({ ...prev, secondaryColor: e.target.value }))} className="h-8 w-8 rounded cursor-pointer border-0" />
                                <input type="text" value={config.secondaryColor} onChange={(e) => setConfig(prev => ({ ...prev, secondaryColor: e.target.value }))} className="flex-1 border rounded px-2 text-sm font-mono" />
                            </div>
                        </div>
                    </div>
                    <button onClick={randomizeColors} className="mt-3 text-xs flex items-center gap-1 text-blue-600 hover:underline"><Shuffle size={12}/> Randomize Colors</button>
                </div>
                <div>
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Type size={18}/> Typography</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Heading Font</label>
                            <select value={config.fontHeading} onChange={(e) => setConfig(prev => ({ ...prev, fontHeading: e.target.value, fontBody: useSingleFont ? e.target.value : prev.fontBody }))} className="w-full border rounded-lg p-2">
                                {AVAILABLE_FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                            </select>
                        </div>
                        <div className="flex items-center gap-2">
                            <input type="checkbox" checked={useSingleFont} onChange={(e) => setUseSingleFont(e.target.checked)} id="singleFont" className="rounded text-blue-600"/>
                            <label htmlFor="singleFont" className="text-sm text-gray-600">Use same font for body</label>
                        </div>
                        {!useSingleFont && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Body Font</label>
                                <select value={config.fontBody} onChange={(e) => setConfig(prev => ({ ...prev, fontBody: e.target.value }))} className="w-full border rounded-lg p-2">
                                    {AVAILABLE_FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                                </select>
                            </div>
                        )}
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><LayoutTemplate size={18}/> Global Style</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Border Radius</label>
                            <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
                                {['none', 'sm', 'md', 'lg', 'full'].map((r) => (
                                    <button key={r} onClick={() => setConfig(prev => ({ ...prev, borderRadius: r as BorderRadius }))} className={`flex-1 py-1 text-xs font-medium rounded capitalize ${config.borderRadius === r ? 'bg-white text-blue-600 shadow' : 'text-gray-500 hover:text-gray-900'}`}>{r}</button>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700">Enable Animations</span>
                            <input type="checkbox" checked={config.enableAnimations} onChange={(e) => setConfig(prev => ({ ...prev, enableAnimations: e.target.checked }))} className="rounded text-blue-600" />
                        </div>
                        <button onClick={randomizeSectionBackgrounds} className="w-full py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm text-gray-700 flex items-center justify-center gap-2"><Shuffle size={14}/> Randomize Section Backgrounds</button>
                    </div>
                </div>
            </div>
        );
    }

    let data: any;
    let type: string = activeSection;
    let blockIndex = -1;

    if (activeSection.startsWith('block-')) {
        const blockId = activeSection.replace('block-', '');
        blockIndex = config.contentBlocks.findIndex(b => b.id === blockId);
        data = config.contentBlocks[blockIndex];
        type = data?.type;
    } else {
        // @ts-ignore
        data = config[activeSection];
    }

    if (!data) return <div className="p-6 text-gray-500">Section not found</div>;

    const getHeaderLabel = () => {
        if (activeSection === 'global') return 'Global Settings';
        if (type === 'hero') return 'Hero Section';
        if (type === 'navbar') return 'Navigation Bar';
        if (type === 'footer') return 'Footer';
        if (type === 'features') return 'Features';
        if (type === 'gallery') return 'Gallery';
        if (type === 'testimonials') return 'Testimonials';
        if (type === 'cta') return 'Call to Action';
        if (type === 'contactForm') return 'Contact Form';
        if (data.title && data.title.length < 25) return data.title;
        return type.charAt(0).toUpperCase() + type.slice(1).replace(/([A-Z])/g, ' $1').trim(); 
    };

    return (
        <div>
            <div className="sticky top-0 bg-white z-10 border-b border-gray-200 px-6 pt-4 pb-0 flex gap-4 items-center">
                <button onClick={() => setActiveTab('content')} className={`pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'content' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>Content</button>
                <button onClick={() => setActiveTab('style')} className={`pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'style' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}>Style</button>
                <div className="flex-1 flex justify-center pb-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200 shadow-sm max-w-[150px] truncate">{getHeaderLabel()}</span>
                </div>
                <div className="flex items-center gap-2 pb-2">
                      <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer" title="Toggle Visibility"><input type="checkbox" checked={data.show} onChange={(e) => updateField('show', e.target.checked)} className="rounded text-blue-600 w-4 h-4" /></label>
                      {activeSection !== 'navbar' && activeSection !== 'footer' && activeSection !== 'hero' && (
                          <button onClick={() => removeSection(activeSection)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors" title="Remove Section"><Trash2 size={16} /></button>
                      )}
                </div>
            </div>

            <div className="p-6 pb-20">
                {activeTab === 'style' ? (
                   <StyleEditor 
                      sectionId={activeSection}
                      data={data}
                      blockIndex={blockIndex}
                      design={config.design} // Pass global design config for fallbacks
                      onUpdate={updateField}
                      onImageUploadTrigger={handleImageUploadTrigger}
                   />
                ) : (
                    <ContentEditor 
                        sectionId={activeSection}
                        type={type}
                        data={data}
                        onUpdate={updateField}
                        onImageUpload={(key, index) => handleImageUploadTrigger(activeSection, key, index)}
                        onItemAdd={handleItemAdd}
                        onItemRemove={handleItemRemove}
                        onItemUpdate={handleItemUpdate}
                    />
                )}
            </div>
        </div>
    );
  };

  return (
    <div className="h-screen bg-gray-100 flex flex-col font-sans text-gray-900 overflow-hidden">
      <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 z-20 sticky top-0 shadow-sm flex-shrink-0">
         <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 text-blue-600">
                 <LayoutTemplate size={24} />
                 <span className="font-bold text-lg hidden md:inline">LandingGen AI</span>
             </div>
             <div className="flex items-center gap-2">
                 <div className="flex bg-gray-100 p-1 rounded-lg border border-gray-200 ml-4">
                     <button onClick={() => setViewMode('editor')} className={`p-1.5 rounded ${viewMode === 'editor' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-900'}`} title="Editor Only"><Code size={18}/></button>
                     <button onClick={() => setViewMode('split')} className={`p-1.5 rounded ${viewMode === 'split' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-900'}`} title="Split View"><AlignJustify size={18} className="rotate-90"/></button>
                     <button onClick={() => setViewMode('preview')} className={`p-1.5 rounded ${viewMode === 'preview' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-900'}`} title="Preview Only"><Eye size={18}/></button>
                 </div>
                 <button onClick={handleReloadPreview} className="p-2 rounded-lg bg-gray-100 border border-gray-200 text-gray-500 hover:text-blue-600 hover:bg-white hover:shadow-sm transition-all"><RefreshCw size={18} /></button>
             </div>
         </div>
         <div className="flex items-center gap-3">
             <button onClick={() => setShowProjectModal(true)} className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 border border-gray-300 px-4 py-2 rounded-lg font-medium text-sm transition-colors"><Upload size={16} /><span className="hidden sm:inline">Projects</span></button>
             <button onClick={() => setShowExportModal(true)} className="flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors"><Download size={16} /><span className="hidden sm:inline">Export</span></button>
         </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
          {(viewMode === 'editor' || viewMode === 'split') && (
             <aside className={`${viewMode === 'editor' ? 'w-full max-w-3xl mx-auto' : 'w-[450px]'} bg-white border-r border-gray-200 flex z-10 shadow-xl transition-all duration-300`}>
                <div className="w-14 md:w-16 flex flex-col items-center py-4 border-r border-gray-200 gap-4 overflow-y-auto hide-scrollbar bg-gray-50 flex-shrink-0">
                    <button onClick={() => handleSectionSelect('global')} className={`p-3 rounded-xl transition-all ${activeSection === 'global' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-200 hover:text-gray-600'}`} title="Global Settings"><Settings size={20}/></button>
                    <button onClick={() => handleSectionSelect('navbar')} className={`p-3 rounded-xl transition-all ${activeSection === 'navbar' ? 'bg-white text-blue-600 shadow border border-blue-100' : 'text-gray-400 hover:bg-gray-200 hover:text-gray-600'}`} title="Navigation Bar"><Globe size={20}/></button>
                    <button onClick={() => handleSectionSelect('footer')} className={`p-3 rounded-xl transition-all ${activeSection === 'footer' ? 'bg-white text-blue-600 shadow border border-blue-100' : 'text-gray-400 hover:bg-gray-200 hover:text-gray-600'}`} title="Footer"><Menu size={20}/></button>
                    
                    <div className="w-8 h-px bg-gray-200 my-1"></div>
                    
                    {config.sectionOrder.map((sectionId) => {
                         if (sectionId === 'hero') return null;
                         const type = sectionId.startsWith('block-') ? config.contentBlocks.find(b => b.id === sectionId.replace('block-',''))?.type : sectionId;
                         const Icon = getSectionIcon(sectionId, type);
                         return (<div key={sectionId}><button onClick={() => handleSectionSelect(sectionId)} className={`p-3 rounded-xl transition-all ${activeSection === sectionId ? 'bg-white text-blue-600 shadow border border-blue-100' : 'text-gray-400 hover:bg-gray-200 hover:text-gray-600'}`} title={type}><Icon size={20}/></button></div>);
                    })}
                    <div className="mt-auto pt-4 relative"><button onClick={() => setShowAddMenu(!showAddMenu)} className="p-3 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"><Plus size={20} /></button></div>
                    {showAddMenu && (
                         <div className="absolute left-16 bottom-4 bg-white shadow-2xl rounded-xl border border-gray-200 p-2 w-64 z-50 grid grid-cols-1 gap-1 max-h-[400px] overflow-y-auto">
                             <h4 className="text-xs font-bold text-gray-500 uppercase px-2 py-1">Add Section</h4>
                             {AI_AVAILABLE_BLOCKS.map(block => (
                                   <button 
                                      key={block.id}
                                      onClick={() => {
                                           if (block.id === 'hero' || block.id === 'navbar' || block.id === 'footer') {
                                                updateConfig(block.id, 'show', true);
                                                setActiveSection(block.id);
                                                setShowAddMenu(false);
                                           } else {
                                                addNewBlock(block.id === 'twoColumnInfo' ? 'two-column-info' : block.id === 'pullQuotes' ? 'pull-quotes' : block.id === 'valueProposition' ? 'value-proposition' : block.id);
                                           }
                                      }}
                                      className="text-left px-3 py-2 hover:bg-gray-50 rounded text-sm font-medium text-gray-700"
                                   >
                                      {block.label}
                                   </button>
                             ))}
                             <div className="h-px bg-gray-100 my-1"></div>
                             <button onClick={() => addNewBlock('content')} className="text-left px-3 py-2 hover:bg-gray-50 rounded text-sm font-medium text-gray-700">Generic Content Block</button>
                         </div>
                    )}
                </div>
                <div className="flex-1 overflow-hidden flex flex-col relative">
                    <div className="flex-1 overflow-y-auto overflow-x-hidden relative h-full">
                        {renderEditor()}
                    </div>
                </div>
             </aside>
          )}
          
          {(viewMode === 'preview' || viewMode === 'split') && (
             <div ref={previewContainerRef} className="flex-1 bg-gray-100 overflow-hidden relative">
                <PreviewFrame key={previewKey}>
                  <div className={`bg-white shadow-2xl mx-auto transition-all duration-500 ease-out origin-top min-h-screen ${viewMode === 'split' ? 'max-w-[1000px] scale-[0.95] mt-4 mb-4' : 'max-w-full'}`} style={{ fontFamily: config.fontBody }}>
                      <Navbar data={{...config.navbar}} theme={config.theme} primaryColor={config.primaryColor} fontHeading={config.fontHeading} currentLang={currentLang} onToggleLanguage={config.navbar.hideLangToggle ? undefined : handleLanguageToggle} onToggleTheme={config.navbar.hideThemeToggle ? undefined : toggleTheme} onSelect={() => handleSectionSelect('navbar')} />
                      
                      {config.sectionOrder.map((sectionId) => {
                          if (sectionId === 'hero') return <Hero key="hero" id="hero" data={config.hero} theme={config.theme} primaryColor={config.primaryColor} secondaryColor={config.secondaryColor} buttonTextColor={config.buttonTextColor} fontHeading={config.fontHeading} fontBody={config.fontBody} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('hero')} />;
                          if (sectionId === 'features') return <Features key="features" id="features" data={config.features} theme={config.theme} fontHeading={config.fontHeading} fontBody={config.fontBody} secondaryColor={config.secondaryColor} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('features')} />;
                          if (sectionId === 'gallery') return <Gallery key="gallery" id="gallery" data={config.gallery} theme={config.theme} fontHeading={config.fontHeading} fontBody={config.fontBody} primaryColor={config.primaryColor} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('gallery')} />;
                          if (sectionId === 'testimonials') return <Testimonials key="testimonials" id="testimonials" data={config.testimonials} theme={config.theme} fontHeading={config.fontHeading} fontBody={config.fontBody} primaryColor={config.primaryColor} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('testimonials')} />;
                          if (sectionId === 'cta') return <CTA key="cta" id="cta" data={config.cta} theme={config.theme} primaryColor={config.primaryColor} buttonTextColor={config.buttonTextColor} fontHeading={config.fontHeading} fontBody={config.fontBody} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('cta')} />;
                          if (sectionId === 'contactForm') return <ContactForm key="contactForm" id="contactForm" data={config.contactForm} theme={config.theme} primaryColor={config.primaryColor} fontHeading={config.fontHeading} fontBody={config.fontBody} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('contactForm')} />;
                          if (sectionId === 'timeline') return <Timeline key="timeline" id="timeline" data={config.timeline} theme={config.theme} fontHeading={config.fontHeading} fontBody={config.fontBody} primaryColor={config.primaryColor} secondaryColor={config.secondaryColor} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('timeline')} />;
                          if (sectionId === 'team') return <Team key="team" id="team" data={config.team} theme={config.theme} fontHeading={config.fontHeading} fontBody={config.fontBody} primaryColor={config.primaryColor} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('team')} />;
                          if (sectionId === 'twoColumnInfo') return <TwoColumnInfo key="twoColumnInfo" id="twoColumnInfo" data={config.twoColumnInfo} theme={config.theme} primaryColor={config.primaryColor} fontHeading={config.fontHeading} fontBody={config.fontBody} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('twoColumnInfo')} />;
                          if (sectionId === 'steps') return <Steps key="steps" id="steps" data={config.steps} theme={config.theme} fontHeading={config.fontHeading} fontBody={config.fontBody} primaryColor={config.primaryColor} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('steps')} />;
                          if (sectionId === 'process') return <Process key="process" id="process" data={config.process} theme={config.theme} fontHeading={config.fontHeading} fontBody={config.fontBody} primaryColor={config.primaryColor} secondaryColor={config.secondaryColor} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('process')} />;
                          if (sectionId === 'manifesto') return <Manifesto key="manifesto" id="manifesto" data={config.manifesto} theme={config.theme} fontHeading={config.fontHeading} primaryColor={config.primaryColor} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('manifesto')} />;
                          if (sectionId === 'valueProposition') return <ValueProposition key="valueProposition" id="valueProposition" data={config.valueProposition} theme={config.theme} fontHeading={config.fontHeading} fontBody={config.fontBody} primaryColor={config.primaryColor} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('valueProposition')} />;
                          if (sectionId === 'philosophy') return <Philosophy key="philosophy" id="philosophy" data={config.philosophy} theme={config.theme} fontHeading={config.fontHeading} fontBody={config.fontBody} primaryColor={config.primaryColor} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('philosophy')} />;
                          if (sectionId === 'pullQuotes') return <PullQuotes key="pullQuotes" id="pullQuotes" data={config.pullQuotes || {show: false, items: []}} theme={config.theme} fontHeading={config.fontHeading} fontBody={config.fontBody} primaryColor={config.primaryColor} borderRadius={config.borderRadius} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('pullQuotes')} />;
                          
                          if (sectionId.startsWith('block-')) {
                               const blockId = sectionId.replace('block-', '');
                               const block = config.contentBlocks.find(b => b.id === blockId);
                               if(!block) return null;

                               const commonProps = {
                                   key: blockId,
                                   id: sectionId,
                                   theme: config.theme,
                                   primaryColor: config.primaryColor,
                                   secondaryColor: config.secondaryColor,
                                   fontHeading: config.fontHeading,
                                   fontBody: config.fontBody,
                                   borderRadius: config.borderRadius,
                                   enableAnimations: config.enableAnimations,
                                   design: config.design,
                                   onSelect: () => handleSectionSelect(sectionId)
                               };

                               switch (block.type) {
                                   case 'hero': return <Hero data={block as any} buttonTextColor={config.buttonTextColor} {...commonProps} />;
                                   case 'features': return <Features data={block as any} {...commonProps} />;
                                   case 'gallery': return <Gallery data={block as any} {...commonProps} />;
                                   case 'testimonials': return <Testimonials data={block as any} {...commonProps} />;
                                   case 'cta': return <CTA data={block as any} buttonTextColor={config.buttonTextColor} {...commonProps} />;
                                   case 'contactForm': return <ContactForm data={block as any} {...commonProps} />;
                                   case 'timeline': return <Timeline data={block as any} {...commonProps} />;
                                   case 'team': return <Team data={block as any} {...commonProps} />;
                                   case 'two-column-info': return <TwoColumnInfo data={block as any} {...commonProps} />;
                                   case 'steps': return <Steps data={block as any} {...commonProps} />;
                                   case 'process': return <Process data={block as any} {...commonProps} />;
                                   case 'manifesto': return <Manifesto data={block as any} {...commonProps} />;
                                   case 'value-proposition': return <ValueProposition data={block as any} {...commonProps} />;
                                   case 'philosophy': return <Philosophy data={block as any} {...commonProps} />;
                                   case 'pull-quotes': return <PullQuotes data={block as any} {...commonProps} />;
                                   case 'pricing': return <Pricing data={block as any} {...commonProps} />;
                                   case 'faq': return <FAQ data={block as any} {...commonProps} />;
                                   case 'stats': return <Stats data={block as any} {...commonProps} />;
                                   case 'logos': return <Logos data={block as any} {...commonProps} />;
                                   default: return <ContentBlockRenderer data={block} {...commonProps} />;
                               }
                          }
                          return null;
                      })}
                      <Footer data={config.footer} theme={config.theme} fontHeading={config.fontHeading} fontBody={config.fontBody} secondaryColor={config.secondaryColor} enableAnimations={config.enableAnimations} design={config.design} onSelect={() => handleSectionSelect('footer')} />
                  </div>
                </PreviewFrame>
             </div>
          )}
      </main>
      
      {showProjectModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-xl shadow-2xl p-6 max-w-2xl w-full max-h-[80vh] flex flex-col">
               <div className="flex justify-between items-center mb-6 flex-shrink-0">
                   <div><h3 className="text-xl font-bold">Project Manager</h3></div>
                   <button onClick={() => setShowProjectModal(false)} className="p-1 hover:bg-gray-100 rounded"><X size={20}/></button>
               </div>
               <div className="flex-1 overflow-y-auto mb-6 pr-2">
                   {savedProjects.map((project) => (
                       <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg hover:border-blue-300 hover:shadow-sm transition-all bg-white group mb-2">
                           <div onClick={() => loadProject(project)} className="cursor-pointer flex-1"><div className="font-bold text-gray-800">{project.name}</div></div>
                           <div className="flex items-center gap-2"><button onClick={() => deleteProject(project.id)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full"><Trash2 size={18} /></button></div>
                       </div>
                   ))}
               </div>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-gray-100 flex-shrink-0">
                   <button onClick={saveProject} className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-medium text-sm transition-colors"><Save size={16} /> Save Current</button>
                   <div className="relative">
                        <button onClick={() => projectImportInputRef.current?.click()} className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-lg font-medium text-sm transition-colors"><Upload size={16} /> Import JSON</button>
                        <input type="file" ref={projectImportInputRef} onChange={handleImportProjectFile} accept=".json" className="hidden" />
                   </div>
               </div>
           </div>
        </div>
      )}

      {showExportModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
           <div className="bg-white rounded-xl shadow-2xl p-6 max-w-md w-full">
               <div className="flex justify-between items-center mb-6">
                   <h3 className="text-xl font-bold">Export Website</h3>
                   <button onClick={() => setShowExportModal(false)} className="p-1 hover:bg-gray-100 rounded"><X size={20}/></button>
               </div>
               <div className="space-y-3">
                   <button onClick={() => handleExport('html')} className="w-full flex items-center justify-between p-4 border rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all group">
                       <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center"><Globe size={20}/></div>
                           <div className="text-left">
                               <div className="font-bold">HTML/CSS Bundle</div>
                               <div className="text-xs text-gray-500">Ready to deploy static site</div>
                           </div>
                       </div>
                       <ChevronRight className="text-gray-300 group-hover:text-blue-500" />
                   </button>
                   <button onClick={() => handleExport('react')} className="w-full flex items-center justify-between p-4 border rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all group">
                       <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center"><Code size={20}/></div>
                           <div className="text-left">
                               <div className="font-bold">React Project</div>
                               <div className="text-xs text-gray-500">Create React App compatible</div>
                           </div>
                       </div>
                       <ChevronRight className="text-gray-300 group-hover:text-blue-500" />
                   </button>
                   <button onClick={() => handleExport('wordpress')} className="w-full flex items-center justify-between p-4 border rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all group">
                       <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-gray-800 text-white rounded-lg flex items-center justify-center"><FileText size={20}/></div>
                           <div className="text-left">
                               <div className="font-bold">WordPress Theme</div>
                               <div className="text-xs text-gray-500">Custom theme zip</div>
                           </div>
                       </div>
                       <ChevronRight className="text-gray-300 group-hover:text-blue-500" />
                   </button>
                   <button onClick={exportProjectJson} className="w-full flex items-center justify-between p-4 border rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all group">
                       <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center"><FileJson size={20}/></div>
                           <div className="text-left">
                               <div className="font-bold">Project JSON</div>
                               <div className="text-xs text-gray-500">Save configuration file</div>
                           </div>
                       </div>
                       <ChevronRight className="text-gray-300 group-hover:text-blue-500" />
                   </button>
               </div>
           </div>
        </div>
      )}

      {/* Image Upload Input (Hidden) */}
      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
    </div>
  );
}

export default App;
